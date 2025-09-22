const express=require('express');

const fetchUser=require('../middleware/fetchuser.js');
const {body,validationResult}=require('express-validator');
const router=express.Router();
const Note=require('../models/Note.js');
console.log(Note);
//Route 1 : Get all Notes using GET : 'api/notes/getuser" Login required
router.get('/fetchallnotes',fetchUser, async(req,res)=>{
    try{
const notes=await Note.find({user:req.user.id});
res.json(notes);

    }
    catch(error)
    {

        console.error(error.message);
        res.status(500).send('Internal Server Error');
    }
})
//Route:2 Add a new note using POST '/api/notes/addnote" , Login required
// router.post('/addnote',fetchUser,[
//     body('title','Enter a valid title').isLength({min:3}),
//     body('desc','Descriptiion must be atleast 5 characters').isLength({min:5})
// ], async(req,res)=>{
//     try{
//         const{title,desc,tag}=req.body;
//         //if there are errors return bad request and the error
//         const errors=validationResult(req);
//         if(!errors.isEmpty())
//         {
//             return res.status(400).json({errors:errors.array()});
//         }
//         const note = new Note({title,desc,tag,user:req.user.id})
//         const savedNote=await note.save();
//         res.json(savedNote);

//     }
//     catch(error)
//     {
//         console.error(error.message);
//         res.status(500).send('Internal Server Error');
//     }
// })
router.post('/addnote', fetchUser, [
  body('title', 'Enter a valid title').isLength({ min: 3 }),
  body('desc', 'Description must be at least 5 characters').isLength({ min: 5 })
], async (req, res) => {
  try {
    const { title, desc, tag } = req.body;
    console.log(req.body);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const note = new Note({
      title,
     desc, 
      tag,
      user: req.user.id
    });

    const savedNote = await note.save();
    res.json(savedNote);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Internal Server Error');
  }
});

//Route 3 Update an existing note using PUT '/api/notes/updatenote'  login required
router.put('/updatenote/:id',fetchUser,async(req,res)=>{
    const{title,desc,tag}=req.body;
    try{
        //Create a new note object
        const newNote={};
        if(title){newNote.title=title};
        if(desc){
            newNote.desc=desc;
        }
        if(tag){newNote.tag=tag;}
        //Find a note to be upadated and upadte it
        let note=await Note.findById(req.params.id);
        if(!note)
        {
            return res.status(404).send('Not Found');
        }
        if(note.user.toString()!== req.user.id)
        {
            return res.status(401).send("Not Allowed");
        }
        note=await Note.findByIdAndUpdate(req.params.id,{$set:newNote},{new:true})
        res.json({note});

    }
    catch(error)
    {
        console.error(error.message);
        res.status(500).send('Internal Server Error');
    }
})
//Deleting an existing note using DELETE : '/api/notes/deletenote' Login required
router.delete('/deletenote/:id',fetchUser,async(req,res)=>{
    try{
        //Find a note by id then delete it 
        let note=await Note.findById(req.params.id);
        if(!note)
        {
            return res.status(404).send("Not Found")
        }
        //Allow deletion if the user owns this note
        if(note.user.toString()!==req.user.id)
        {
return res.status(401).send("Not Allowed");
        }
        note=await Note.findByIdAndDelete(req.params.id);
        res.json({"Success":"Note has been deleted",note:note});

    }
    catch(error)
    {
        console.error(error.message);
        res.status(500).send('Internal Server Error');
    }
})
module.exports=router;
