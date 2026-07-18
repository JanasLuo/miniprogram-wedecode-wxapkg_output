$gwx17_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_9 || [];
function gz$gwx17_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'show']],[[7],[3,'global']]])
Z([[7],[3,'show']])
Z([3,'desc'])
Z([[7],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_9=true;
var x=['./modules/trails/copy-tms-ui/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_9_1()
var o0B=_v()
_(r,o0B)
if(_oz(z,0,e,s,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(r,xAC)
if(_oz(z,1,e,s,gg)){xAC.wxVkey=1
var oBC=_n('view')
_rz(z,oBC,'class',2,e,s,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,3,e,s,gg)){fCC.wxVkey=1
}
else{fCC.wxVkey=2
var cDC=_n('slot')
_(fCC,cDC)
}
fCC.wxXCkey=1
_(xAC,oBC)
}
o0B.wxXCkey=1
xAC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/copy-tms-ui/loading/index.wxml'] = [$gwx17_XC_9, './modules/trails/copy-tms-ui/loading/index.wxml'];else __wxAppCode__['modules/trails/copy-tms-ui/loading/index.wxml'] = $gwx17_XC_9( './modules/trails/copy-tms-ui/loading/index.wxml' );
	;__wxRoute = "modules/trails/copy-tms-ui/loading/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/copy-tms-ui/loading/index.js";define("modules/trails/copy-tms-ui/loading/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0,addGlobalClass:!0,virtualHost:!0},externalClasses:["container-class"],properties:{horizon:{type:Boolean,value:!1},show:{type:Boolean,value:!0},global:{type:Boolean,value:!1},iconSize:{type:String,value:null},text:{type:String,value:""},iconColor:{type:String,value:""},textColor:{type:String,value:""},type:{type:String,value:"circle"}},data:{loadingIconSize:""},methods:{onClickIcon:function(){this.triggerEvent("click-icon")},onClickText:function(){this.triggerEvent("click-text")}},tmsAutoReport:!0,tmsReportEvents:[{name:"onClickIcon",type:"bind:tap"},{name:"onClickText",type:"bind:tap"}],tmsComponentName:"loading"});
},{isPage:false,isComponent:true,currentFile:'modules/trails/copy-tms-ui/loading/index.js'});require("modules/trails/copy-tms-ui/loading/index.js");