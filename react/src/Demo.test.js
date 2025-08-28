import { render } from '@testing-library/react';
import logo_react from './logo_react.svg'
import Demo from './Demo';
import {verify_component} from './doc_as_test.js';

test('renders as doc', () => {

  var MyComponent = Demo;
  var props = {language: "React", logo_image: logo_react};

  let html = render(<MyComponent {...props} />);

  verify_component(MyComponent.name, html.container.outerHTML, props);

});
