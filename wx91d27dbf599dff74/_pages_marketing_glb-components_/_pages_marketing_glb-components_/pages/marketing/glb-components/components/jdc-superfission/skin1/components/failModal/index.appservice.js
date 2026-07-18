$gwx72_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_15 || [];
function gz$gwx72_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'supfission_fail_cont'])
Z([[2,'!'],[[2,'!'],[[7],[3,'isMasterType']]]])
Z([[2,'!'],[[7],[3,'isMasterType']]])
Z([[7],[3,'guestCanCreateGroup']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_15=true;
var x=['./pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_15_1()
var xGD=_n('view')
_rz(z,xGD,'class',0,e,s,gg)
var oHD=_v()
_(xGD,oHD)
if(_oz(z,1,e,s,gg)){oHD.wxVkey=1
}
var fID=_v()
_(xGD,fID)
if(_oz(z,2,e,s,gg)){fID.wxVkey=1
var cJD=_v()
_(fID,cJD)
if(_oz(z,3,e,s,gg)){cJD.wxVkey=1
}
cJD.wxXCkey=1
}
oHD.wxXCkey=1
fID.wxXCkey=1
_(r,xGD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.wxml'] = [$gwx72_XC_15, './pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.wxml'];else __wxAppCode__['pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.wxml'] = $gwx72_XC_15( './pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.wxml' );
	;__wxRoute = "pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.js";define("pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../bases/component.js"),t={properties:{prizeConfig:Object,info:Object,isMasterType:String,toastModalCont:String,guestCanCreateGroup:Boolean},data:{},attached:function(){},detached:function(){},methods:{handleClose:function(){this.triggerEvent("close")},handleReOpen:function(){this.triggerEvent("createGroup"),this.triggerEvent("close")},handleStart:function(){this.triggerEvent("createGroup",{currentTarget:{dataset:{rd:14}}}),this.triggerEvent("close")}}};new e.JDComponent(t);
},{isPage:false,isComponent:true,currentFile:'pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.js'});require("pages/marketing/glb-components/components/jdc-superfission/skin1/components/failModal/index.js");