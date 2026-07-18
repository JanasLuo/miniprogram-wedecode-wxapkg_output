$gwx106_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx106_XC_6 || [];
function gz$gwx106_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx106_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx106_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx106_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'preventTouchMove'])
Z([a,[3,'pop pop--'],[[7],[3,'type']],[3,' '],[[2,'?:'],[[7],[3,'show']],[1,'pop--show'],[1,'']]])
Z([[7],[3,'overlay']])
Z([3,'pop__container external-class'])
Z([a,[3,'z-index: '],[[2,'+'],[[7],[3,'zIndex']],[1,1]],[3,';']])
Z([[7],[3,'showHeader']])
Z([3,'pop__header'])
Z([3,'header-left'])
Z([3,'header-right'])
})(__WXML_GLOBAL__.ops_cached.$gwx106_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx106_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx106_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx106_XC_6=true;
var x=['./poi/components/pop-manager/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx106_XC_6_1()
var fKB=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,2,e,s,gg)){cLB.wxVkey=1
}
var hMB=_mz(z,'view',['class',3,'style',1],[],e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,5,e,s,gg)){oNB.wxVkey=1
var cOB=_n('view')
_rz(z,cOB,'class',6,e,s,gg)
var oPB=_n('slot')
_rz(z,oPB,'name',7,e,s,gg)
_(cOB,oPB)
var lQB=_n('slot')
_rz(z,lQB,'name',8,e,s,gg)
_(cOB,lQB)
_(oNB,cOB)
}
var aRB=_n('slot')
_(hMB,aRB)
oNB.wxXCkey=1
_(fKB,hMB)
cLB.wxXCkey=1
_(r,fKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx106_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx106_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['poi/components/pop-manager/index.wxml'] = [$gwx106_XC_6, './poi/components/pop-manager/index.wxml'];else __wxAppCode__['poi/components/pop-manager/index.wxml'] = $gwx106_XC_6( './poi/components/pop-manager/index.wxml' );
	;__wxRoute = "poi/components/pop-manager/index";__wxRouteBegin = true;__wxAppCurrentFile__="poi/components/pop-manager/index.js";define("poi/components/pop-manager/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{showHeader:{type:Boolean,value:!1},title:{type:String,value:""},closePosition:{type:String,value:"right"},show:{type:Boolean,value:!1},overlay:{type:Boolean,value:!0},showOverlay:{type:Boolean,value:!0},type:{type:String,value:"center"},zIndex:{type:Number,value:200}},externalClasses:["external-class"],methods:{handleMaskClick:function(){this.triggerEvent("clickmask",{})},close:function(){this.triggerEvent("close",{})},preventTouchMove:function(){}}});
},{isPage:false,isComponent:true,currentFile:'poi/components/pop-manager/index.js'});require("poi/components/pop-manager/index.js");