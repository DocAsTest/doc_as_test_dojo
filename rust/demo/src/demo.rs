#![allow(dead_code)]
pub fn language() -> String {
    "Rust".to_string()
}

#[cfg(test)]
mod tests {

    use super::*;

    use crate::doc_as_test::DocAsTest;
    use doc_as_test_derive::doc_as_test;

    #[doc_as_test()]
    fn project_info() {
        doc.write(format!("* Language: `{}`", language()));
    }
    // #[doc_as_test(title = "Project info")]
    // fn project_info() {
    //     doc.write(format!("* Language: `{}`", language()));
    // }
}
