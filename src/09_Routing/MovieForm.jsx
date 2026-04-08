import React from 'react';
import { withFormik, Field, Form } from 'formik';
import * as Yup from 'yup';
import './index.css';

const MovieForm = ({ errors, touched}) => (
     <div>
         <Form>
                <h1>Add Comment</h1>
                <label>MovieId:
                <Field type="text"
                    name="MovieId" placeholder="Enter Movie Id" 
                    style={{ width:'30%',outlineColor:'black'}} />
                {touched.MovieId && errors.MovieId && <span style={{ color: 'red'}}>{errors.MovieId}</span>}
                </label>
                <br />
                <label>
                     MovieName:
                     <Field type="text"
                    name="MovieName" placeholder="Enter Movie Name" 
                    style={{ width:'30%',outlineColor:'black'}} />
                {touched.MovieName && errors.MovieName && <span style={{ color: 'red'}}>{errors.MovieName}</span>}
                </label>
                <br />
                <label>
                    LeadActor:
                    <Field type="text"
                    name="LeadActor" placeholder="Enter Lead Actor" 
                    style={{ width:'30%',outlineColor:'black'}} />
                {touched.LeadActor && errors.LeadActor && <span style={{ color: 'red'}}>{errors.LeadActor}</span>}
                </label>
                <br />
                <label>
                    LeadActress:
                    <Field type="text"
                    name="LeadActress" placeholder="Enter Lead Actress" 
                    style={{ width:'30%',outlineColor:'black'}} />
                {touched.LeadActress && errors.LeadActress && <span style={{ color: 'red'}}>{errors.LeadActress}</span>}
                </label>
                <br />
                <label>
                    YearofRelease:
                    <Field type="text"
                    name="YearofRelease" placeholder="Enter Year of Release" 
                    style={{ width:'30%',outlineColor:'black'}} />
                {touched.YearofRelease && errors.YearofRelease && <span style={{ color: 'red'}}>{errors.YearofRelease}</span>}
                </label>
                <br />
                <label>
                    Language:
                    <Field type="text"
                    name="Language" placeholder="Enter Language" 
                    style={{ width:'30%',outlineColor:'black'}} />
                {touched.Language && errors.Language && <span style={{ color: 'red'}}>{errors.Language}</span>}
                </label>
                <br />
                <label>
                    Collection:
                    <Field type="text"
                    name="Collection" placeholder="Enter Collection" 
                    style={{ width:'30%',outlineColor:'black'}} />
                {touched.Collection && errors.Collection && <span style={{ color: 'red'}}>{errors.Collection}</span>}
                </label>
                <br />
                <button type="submit">Submit</button>
         </Form>
    </div>
)
const FormikIssueForm = withFormik({
    mapPropsToValues: () => ({
        MovieId: '',
        MovieName: '',
        LeadActor: '',
        LeadActress:'',
        YearofRelease:'',
        Language:'',
        Collection:''
    }),
    validationSchema: Yup.object().shape({
        MovieId: Yup.number().required('Movie Id is required'),
        MovieName: Yup.string().required('Movie Name is required'),
        LeadActor: Yup.string().required('LeadActor is required'),
        LeadActress: Yup.string().required('LeadActress is required'),
        YearofRelease: Yup.number().required('YearofRelease is required'),
        Language: Yup.string().required('Language is required'),
        Collection: Yup.string().required('Collection is required'),
    }),
    handleSubmit(values, { props, resetForm, setSubmitting, setErrors }) {
        props.onSubmit(values); 
        setSubmitting(false);     
    }
   
})(MovieForm)
export default FormikIssueForm;
