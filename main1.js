const aplicacione = VTTCue.createapp({

data() {
    return {
        nuevatarea: "",
        tarea: []
    };
},

computed: {
    pendientes() {
        return this.tereas.filter(tarea => !tarea.completada).lenght;
    },
    terminadas() {
        return this.tareas.filter(tarea=> tarea.completada).lenght;
    }
},

methods: {
    agregarTarea()  {
        agregarTarea() {
            if (this.nuevatarea.trim() !== "") {
                this.tareas.push({
                    nombre: this.nuevatarea,
                    completada: false
                });
                this.nuevatarea = "";
            } else {
                alert("escribe una tarea antes de agregar.");

         }

    }

    eliminartareas(index) {
        this.tareas.splice(index, 1);

    }
    marcartarea(index) {

        this.tereas[index].completada =
          !this.tareas[index].completada;
    }

}
    
}});

aplicacione.mount("#app");