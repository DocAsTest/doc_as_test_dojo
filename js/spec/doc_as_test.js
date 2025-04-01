const fs = require('fs');

function name_to_filename(name) {
    return name.replaceAll(' ', '_').toLowerCase();
}

function verify(title, text) {
    const name = name_to_filename(title);
    received_filename='spec/docs/'+ name + '.received.adoc';
    approved_filename='spec/docs/'+ name + '.approved.adoc';

    if (fs.existsSync(received_filename)) {
        fs.unlinkSync(received_filename);
    }


    if (!fs.existsSync(approved_filename)) {
        fs.writeFileSync(received_filename, text);
        fail(`No approved file: ${approved_filename}`);
        return;
    }
        console.log("xxx");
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

            content.push(page.map(item => {
                var filename = name_to_filename(item);
                return `include::${filename}.approved.adoc[leveloffset=+1]`;
            }));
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

module.exports = {
    doc,
    doc_describe,
    verify
}