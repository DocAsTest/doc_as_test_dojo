struct Demo {}

impl Demo {
    fn language() -> String {
        "Rust".to_string()
    }
}

#[cfg(test)]
mod tests {

    use super::*;
    use crate::doc_as_test::DocAsTest;

    #[test]
    fn project_info() {
        let mut doc = DocAsTest::new("Project info");
        doc.write(format!("* Language: `{}`", Demo::language()));

        doc.verify();
    }
}
