import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'

const app = express()
app.use(express.json())
app.use('/images', express.static('images'))
app.use(cors())
mongoose.connect('mongodb://127.0.0.1:27017/Joblisting')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err))
const JobSchema = new mongoose.Schema({
  companyname: { type: String, required: true },
  companyLogo: { type: String, required: true },
  country: { type: String, required: true },
  countrylogo:{ type: String, required: true },
  category: { type: String, required: true },
  categorylogo: { type: String, required: true },
  skills: { type: [String], required: true },
  workexperience: { type: Number, required: true },
  salary: { type: Number, required: true },
  lastDate: { type: String, required: true },
  description: { type: String }
}, { timestamps: true })
const Job = mongoose.model('Job', JobSchema)
const ApplicationSchema = new mongoose.Schema({
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  fullname: String,
  email: String,
  phone: String,
  resume: String,
  skills:String,
  message: String
}, { timestamps: true })

const Application = mongoose.model('Application', ApplicationSchema)
app.get('/', (req, res) => {
  res.send('Job Portal Backend Running')
})
app.post('/jobs', async (req, res) => {
  const job = new Job(req.body)
  await job.save()
  res.status(201).json(job)
})
app.get('/jobs', async (req, res) => {
  const jobs = await Job.find()
  res.json(jobs)
})
app.get('/jobs/:id', async (req, res) => {
  const job = await Job.findById(req.params.id)
  res.json(job)
})
app.get('/jobs/country/:country', async (req, res) => {
  const jobs = await Job.find({ country: req.params.country })
  res.json(jobs)
})
app.get('/jobs/company/:companyname', async (req, res) => {
  const jobs = await Job.find({ companyname: req.params.companyname })
  res.json(jobs)
})
app.put('/jobs/:id', async (req, res) => {
  await Job.findByIdAndUpdate(req.params.id, req.body)
  res.send('Job Updated Successfully')
})
app.delete('/jobs/:id', async (req, res) => {
  await Job.findByIdAndDelete(req.params.id)
  res.send('Job Deleted Successfully')
})
app.post('/apply', async (req, res) => {
  const application = new Application(req.body)
  await application.save()
  res.status(201).send('Application Submitted Successfully')
})
app.get('/applications', async (req, res) => {
  const apps = await Application.find().populate('jobId')
  res.json(apps)
})
app.get('/applications/user/:email', async (req, res) => {
  const apps = await Application.find({ email: req.params.email });
  res.json(apps);
});

app.listen(2007, () => {
  console.log('Server running on port 2007')
})
