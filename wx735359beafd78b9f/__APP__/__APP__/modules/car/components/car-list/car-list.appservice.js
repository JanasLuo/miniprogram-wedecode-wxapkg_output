$gwx_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_22 || [];
function gz$gwx_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'renderTag']],[1,'view']])
Z([3,'clickMask'])
Z([3,'layer mode-view'])
Z([3,'clickContent'])
Z([3,'list'])
Z([a,[3,'body '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'cars']],[3,'length']],[1,1]],[1,'onlyone'],[1,'']]])
Z([[7],[3,'formattedCars']])
Z([[6],[[7],[3,'item']],[3,'wecarId']])
Z([[2,'!=='],[[7],[3,'index']],[1,0]])
Z([3,'clickCar'])
Z([3,'caritem'])
Z([[7],[3,'item']])
Z([3,'hover'])
Z([[6],[[7],[3,'item']],[3,'formattedPlate']])
Z([[7],[3,'showMoreBtn']])
Z(z[1])
Z([3,'layer'])
Z(z[3])
Z(z[4])
Z([a,z[5][1],z[5][2]])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_22=true;
var x=['./modules/car/components/car-list/car-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_22_1()
var hEJ=_v()
_(r,hEJ)
if(_oz(z,0,e,s,gg)){hEJ.wxVkey=1
var oFJ=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cGJ=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var oHJ=_n('view')
_rz(z,oHJ,'class',5,e,s,gg)
var aJJ=_v()
_(oHJ,aJJ)
var tKJ=function(bMJ,eLJ,oNJ,gg){
var oPJ=_v()
_(oNJ,oPJ)
if(_oz(z,8,bMJ,eLJ,gg)){oPJ.wxVkey=1
}
var fQJ=_mz(z,'view',['bindtap',9,'class',1,'data-car-info',2,'hoverClass',3],[],bMJ,eLJ,gg)
var cRJ=_v()
_(fQJ,cRJ)
if(_oz(z,13,bMJ,eLJ,gg)){cRJ.wxVkey=1
}
cRJ.wxXCkey=1
_(oNJ,fQJ)
oPJ.wxXCkey=1
return oNJ
}
aJJ.wxXCkey=2
_2z(z,6,tKJ,e,s,gg,aJJ,'item','index','{{item.wecarId}}')
var lIJ=_v()
_(oHJ,lIJ)
if(_oz(z,14,e,s,gg)){lIJ.wxVkey=1
}
lIJ.wxXCkey=1
_(cGJ,oHJ)
_(oFJ,cGJ)
_(hEJ,oFJ)
}
else{hEJ.wxVkey=2
var hSJ=_mz(z,'cover-view',['bindtap',15,'class',1],[],e,s,gg)
var oTJ=_mz(z,'cover-view',['catchtap',17,'class',1],[],e,s,gg)
var cUJ=_n('cover-view')
_rz(z,cUJ,'class',19,e,s,gg)
var lWJ=_v()
_(cUJ,lWJ)
var aXJ=function(eZJ,tYJ,b1J,gg){
var x3J=_v()
_(b1J,x3J)
if(_oz(z,22,eZJ,tYJ,gg)){x3J.wxVkey=1
}
var o4J=_mz(z,'cover-view',['bindtap',23,'class',1,'data-car-info',2,'hoverClass',3],[],eZJ,tYJ,gg)
var f5J=_v()
_(o4J,f5J)
if(_oz(z,27,eZJ,tYJ,gg)){f5J.wxVkey=1
}
f5J.wxXCkey=1
_(b1J,o4J)
x3J.wxXCkey=1
return b1J
}
lWJ.wxXCkey=2
_2z(z,20,aXJ,e,s,gg,lWJ,'item','index','{{item.wecarId}}')
var oVJ=_v()
_(cUJ,oVJ)
if(_oz(z,28,e,s,gg)){oVJ.wxVkey=1
}
oVJ.wxXCkey=1
_(oTJ,cUJ)
_(hSJ,oTJ)
_(hEJ,hSJ)
}
hEJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_22";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/car-list/car-list.wxml'] = [$gwx_XC_22, './modules/car/components/car-list/car-list.wxml'];else __wxAppCode__['modules/car/components/car-list/car-list.wxml'] = $gwx_XC_22( './modules/car/components/car-list/car-list.wxml' );
	;__wxRoute = "modules/car/components/car-list/car-list";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/components/car-list/car-list.js";define("modules/car/components/car-list/car-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2");Component({properties:{cars:{type:Array,value:[],observer:function(e){this.setData({formattedCars:Array.isArray(e)?e.map((function(e){return t({formattedPlate:(r=e.plate,r&&"string"==typeof r?r.length<=2||/·/.test(r)?r:"".concat(r.substring(0,2),"·").concat(r.substring(2)):"")},e);var r})):[]})}},title:{type:String,value:"选择车辆"},moreText:{type:String,value:"查询其他车辆"},showMoreBtn:{type:Boolean,value:!1},renderTag:{type:String,value:"cover-view"}},data:{formattedCars:[]},methods:{chooseOtherCar:function(){this.triggerEvent("choose-other-car",{},{})},clickCar:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{currentTarget:{}},r=e.currentTarget.dataset.carInfo,a=t({},r);delete a.formattedPlate,this.triggerEvent("choose-car",a,{})},clickContent:function(){},clickMask:function(){this.triggerEvent("click-mask",{},{})}},tmsAutoReport:!0,tmsReportEvents:[{name:"clickMask",type:"bind:tap"},{name:"clickContent",type:"catch:tap"},{name:"clickCar",type:"bind:tap"},{name:"chooseOtherCar",type:"bind:tap"}],tmsComponentName:"car-list"});
},{isPage:false,isComponent:true,currentFile:'modules/car/components/car-list/car-list.js'});require("modules/car/components/car-list/car-list.js");