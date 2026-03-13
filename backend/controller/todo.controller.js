const Todos = require("../model/todoSchema.js");

const allTodos = async (req, res) => {
    try {
        const res_data = await Todos.find();

        res.json({
            success: true,
            message: "Todos data loded sucessfully",
            data: res_data
        })

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }


}

const singalTodo = async (req, res) => {
    try {
        const id = req.params.id;
        const res_data = await Todos.findById(id);

        res.json({
            success: true,
            message: "Todos data loded sucessfully",
            data: res_data
        })

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }

}

const deleteTodo = async (req, res) => {
    try {
        const id = req.params.id;
        await Todos.findByIdAndDelete(id);
        const res_data = await Todos.find();
        res.json({
            success: true,
            message: "Todos data loded sucessfully",
            data: res_data
        })

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }

}

const get_addTodo = async (req, res) => {
    try {
        res.json({
            success: true,
            message: "",
        })

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }

}

const post_addTodo = async (req, res) => {

    try {
        const todo = req.body;
        console.log(todo);

        const newTodo = new Todos(todo);
        await newTodo.save();
        const res_data = await Todos.find();

        res.json({
            success: true,
            message: "Todos data loded sucessfully",
            data: res_data
        })

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }

}
const get_updateTodo = async (req, res) => {
    try {
        const id = req.params.id;
        const res_data = await Todos.findById(id);
        res.json({
            success: true,
            message: "Todos data loded sucessfully",
            data: res_data
        })

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }

}

const put_updateTodo = async (req, res) => {
    try {
        const id = req.params.id;
        const updateTodo = req.body;

        // const updateTodo = new Todos(todo);
        await Todos.findByIdAndUpdate(id, updateTodo, { new: true });
        const res_data = await Todos.find();

        res.json({
            success: true,
            message: "Todos data loded sucessfully",
            data: res_data
        })

    } catch (error) {
        res.json({
            success: false,
            message: error.message
        })
    }

}

module.exports = {
    allTodos,
    singalTodo,
    deleteTodo,
    get_addTodo,
    post_addTodo,
    get_updateTodo,
    put_updateTodo

}