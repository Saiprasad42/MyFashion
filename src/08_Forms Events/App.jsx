import React from 'react';
import { withFormik, Field, Form } from 'formik';
import * as Yup from 'yup';
 
const SubjectForm = ({ errors, touched }) => (
  <div>
    <h1>Enter Subject Marks</h1>
    <Form>
      <div>
        <label>
          Physics:
          <Field
            type="number"
            name="physics"
            placeholder="Enter Physics Marks"
            style={{ width: '30%', outlineColor: 'black' }}
          />
          {touched.physics && errors.physics && (
            <span style={{ color: 'red' }}>{errors.physics}</span>
          )}
        </label>
      </div>
      <div style={{marginTop:'10px'}}>
        <label>
          Chemistry:
          <Field
            type="number"
            name="chemistry"
            placeholder="Enter Chemistry Marks"
            style={{ width: '30%', outlineColor: 'black' }}
          />
          {touched.chemistry && errors.chemistry && (
            <span style={{ color: 'red' }}>{errors.chemistry}</span>
          )}
        </label>
      </div>
      <div style={{marginTop:'10px'}}>
        <label>
          Biology:
          <Field
            type="number"
            name="biology"
            placeholder="Enter Biology Marks"
            style={{ width: '30%', outlineColor: 'black' }}
          />
          {touched.biology && errors.biology && (
            <span style={{ color: 'red' }}>{errors.biology}</span>
          )}
        </label>
      </div>
      <div style={{marginTop:'10px'}}>
        <label>
          Mathematics:
          <Field
            type="number"
            name="mathematics"
            placeholder="Enter Mathematics Marks"
            style={{ width: '30%', outlineColor: 'black' }}
          />
          {touched.mathematics && errors.mathematics && (
            <span style={{ color: 'red' }}>{errors.mathematics}</span>
          )}
        </label>
      </div>
      <button type="submit" style={{marginTop:'10px'}}>Find Average</button>
    </Form>
  </div>
);
 
const FormikEnhancedForm = withFormik({
  mapPropsToValues: () => ({
    physics: '',
    chemistry: '',
    biology: '',
    mathematics: ''
  }),
  validationSchema: Yup.object().shape({
    physics: Yup.number()
      .required('Physics Marks is required')
      .min(0, 'Minimum value is 0')
      .max(100, 'Maximum value is 100'),
    chemistry: Yup.number()
      .required('Chemistry Marks is required')
      .min(0, 'Minimum value is 0')
      .max(100, 'Maximum value is 100'),
    biology: Yup.number()
      .required('Biology Marks is required')
      .min(0, 'Minimum value is 0')
      .max(100, 'Maximum value is 100'),
    mathematics: Yup.number()
      .required('Mathematics Marks is required')
      .min(0, 'Minimum value is 0')
      .max(100, 'Maximum value is 100')
  }),
  handleSubmit: (values) => {
    const totalMarks = Object.values(values).reduce((acc, mark) => acc + parseFloat(mark || 0), 0);
    const averageMarks = totalMarks / Object.keys(values).length;
    alert(`The average marks are: ${averageMarks.toFixed(2)}`);
  },
})(SubjectForm);
 
const App = () => {
  return (
    <div>
      <FormikEnhancedForm />
    </div>
  );
};
 
export default App;