const fs = require('fs');

function name_to_filename(name) {
    return name.replaceAll(' ', '_').toLowerCase();
}

function verify(title, text) {
    const name = name_to_filename(title);
    let received_filename='./docs/'+ name + '.received.adoc';
    let approved_filename='./docs/'+ name + '.approved.adoc';

    if (fs.existsSync(received_filename)) {
        fs.unlinkSync(received_filename);
    }


    if (!fs.existsSync(approved_filename)) {
        fs.writeFileSync(received_filename, text);
        // No approved file
        expect(true).toBeFalsy();
        return;
    }
    var approved;
    try {
        approved = fs.readFileSync(approved_filename, 'utf8');
        if (approved === text) {
            return;
        }      
    } catch (err) {
        console.error(err);
    }

    fs.writeFileSync(received_filename, text);
    expect(text).toEqual(approved);
}


function doc_describe(name, describe_function) {
    return describe(name, function() {
        var page = [];
        var describe_content = []
        describe_function(page, describe_content);

        it("finish_describe", function() {
            var content = [`= ${name}`, ":toc: left"];
            describe_content.forEach(line => content.push(line));

            page.map(item => {
                var filename = name_to_filename(item);
                return `include::${filename}.approved.adoc[leveloffset=+1]`;
            }).forEach(line => content.push(line));
            verify(name, content.join('\n')); 
        });

    });
}

function doc(name, page, test_function) {
    page.push(name);
    return it(name, function() {
        var content = [`= ${name}`, ""];
        
        test_function(content);

        verify(name, content.join('\n'));
    });
}


function verify_component(name, html, props) {
  let doc = `
= Component *${name}*

[%collapsible, title="props"]
====
----
${JSON.stringify(props, null, 2)}
----
====
_Rendering_
++++
<style>
include::../src/${name}.css[]
</style>
${html}
++++

.Html
----
${html}
----

  `;

  verify(name, doc);
}

module.exports = {
    doc,
    doc_describe,
    verify,
    verify_component
}