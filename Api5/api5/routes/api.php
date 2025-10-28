<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\DB;

Route::get('/tareas',function(){

    $tareas=DB::table("tareas")
        ->select('id', 'NombreTarea', 'Resposable as Responsable', 'estado')
        ->get();
    return $tareas;

});

Route::get("/tarea/{id}",function($id){

    $tarea=DB::table("tareas")
        ->select('id', 'NombreTarea', 'Resposable as Responsable', 'estado')
        ->where("id",$id)
        ->get();
    return $tarea;

});

Route::get("/borrart/{id}", function($id){

   $tarea=DB::table("tareas")->where("id",$id)->delete();
   if($tarea){
    $res=[
        "estado"=>"ok",
        "resp"=>"Tarea elimina con exito"
    ];
   }else{
 $res=[
        "estado"=>"no",
        "resp"=>"Tarea no eliminada"
    ];

   }

   return $res;


});

Route::get("/creart/{responsable}/{tarea}",function($responsable,$tarea){


    $insertar=DB::table("tareas")->insert(
        [
            "NombreTarea"=>$tarea,
            "Resposable"=>$responsable,
            "estado"=>1
        ]);
    
    if ($insertar) {
        $res=[
            "estado" => "ok", 
            "resp" => "Tarea creada con éxito"];
    } else {
        $res=[
         "estado" => "no",
         "resp" => "No se pudo crear la tarea"
        ];
    }

    return $res;
});

Route::get("/editart/{id}/{responsable}/{tarea}",function($id, $responsable,$tarea){


    $actualiz=DB::table("tareas")->where("id", $id)->update(
        [
            "NombreTarea"=>$tarea,
            "Resposable"=>$responsable,
            "estado"=>1
        ]);
    
    if ($actualiz) {
        $res=[
            "estado" => "ok", 
            "resp" => "Tarea actualizada con éxito"];
    } else {
        $res=[
         "estado" => "no",
         "resp" => "No se pudo actualizar la tarea"
        ];
    }

    return $res;
});

Route::get("/completar/{id}", function($id){
    $tarea = DB::table("tareas")->where("id", $id)->first();
    if ($tarea) {
        $actualiz = DB::table("tareas")->where("id", $id)->update(["estado" => 0]);
        if ($actualiz) {
            $res = [
                "estado" => "ok", 
                "resp" => "Tarea marcada como completada"
            ];
            return $res;
        } else {
            $res = [
                "estado" => "no",
                "resp" => "No se pudo completar la tarea"
            ];
            return $res;
        }
    } else {
        return ["estado" => "no", "resp" => "Tarea no encontrada"];
    }
});

Route::get('/estados', function(){
    $estados = DB::table("estados")->get();
    return $estados;
});

Route::get("/cambiarestado/{id}/{estado}", function($id, $estado){
    $actualiz = DB::table("tareas")->where("id", $id)->update(["estado" => $estado]);
    if ($actualiz) {
        return [
            "estado" => "ok", 
            "resp" => "Estado actualizado"
        ];
    } else {
        return [
            "estado" => "no",
            "resp" => "No se pudo actualizar el estado"
        ];
    }
});

Route::get('/schema/tareas', function () {
    try {
        $cols = DB::select("SHOW COLUMNS FROM `tareas`");
        return response()->json($cols);
    } catch (\Exception $e) {
        return response()->json(['error' => $e->getMessage()], 500);
    }
});