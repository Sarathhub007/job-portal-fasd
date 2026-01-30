import  { Component } from 'react';

class JobSearch extends Component {
    constructor()
    {
        const {jobsList} = this.state;
    }
    componentDidMount()
    {
        callApi("GET", BASEURL + "jobs/getjobs", "". this.getResponse);
    }
    getResponse(response)
    {
        let data = JSON.parse(response);
        this.setState({jobsList : data});


    }
    render() {
        return (
            <div>
                <h2>Job Search</h2>
            </div>
        );
    }
}

export default JobSearch;
