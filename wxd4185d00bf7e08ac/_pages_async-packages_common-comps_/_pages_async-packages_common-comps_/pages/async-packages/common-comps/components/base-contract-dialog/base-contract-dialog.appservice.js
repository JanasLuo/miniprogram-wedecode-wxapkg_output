$gwx30_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_9 || [];
function gz$gwx30_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([a,[3,'base-contract-dialog dialog-class '],[[2,'?:'],[[7],[3,'show']],[1,'base-contract-dialog-show'],[1,'']]])
Z([3,'title'])
Z([3,'body'])
Z([3,'base-contract-dialog-footer footer-class'])
Z([[7],[3,'confirmText']])
Z([3,'footer'])
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_9=true;
var x=['./pages/async-packages/common-comps/components/base-contract-dialog/base-contract-dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_9_1()
var b9B=_mz(z,'view',['catch:touchmove',0,'class',1],[],e,s,gg)
var o0B=_n('slot')
_rz(z,o0B,'name',2,e,s,gg)
_(b9B,o0B)
var xAC=_n('slot')
_rz(z,xAC,'name',3,e,s,gg)
_(b9B,xAC)
var oBC=_n('view')
_rz(z,oBC,'class',4,e,s,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,5,e,s,gg)){fCC.wxVkey=1
}
else{fCC.wxVkey=2
var cDC=_n('slot')
_rz(z,cDC,'name',6,e,s,gg)
_(fCC,cDC)
}
fCC.wxXCkey=1
_(b9B,oBC)
_(r,b9B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/base-contract-dialog/base-contract-dialog.wxml'] = [$gwx30_XC_9, './pages/async-packages/common-comps/components/base-contract-dialog/base-contract-dialog.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/base-contract-dialog/base-contract-dialog.wxml'] = $gwx30_XC_9( './pages/async-packages/common-comps/components/base-contract-dialog/base-contract-dialog.wxml' );
	;__wxRoute = "pages/async-packages/common-comps/components/base-contract-dialog/base-contract-dialog";__wxRouteBegin = true;__wxAppCurrentFile__="pages/async-packages/common-comps/components/base-contract-dialog/base-contract-dialog.js";define("pages/async-packages/common-comps/components/base-contract-dialog/base-contract-dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{multipleSlots:!0},externalClasses:["dialog-class","header-class","body-class","footer-class","blank-class"],properties:{show:{type:Boolean,value:!1},contractConfig:{type:Array,value:[]},confirmText:{type:String,value:""},isConfirmDisable:{type:Boolean,value:!1}},data:{activeIndex:0},methods:{onConfirm:function(){this.properties.isConfirmDisable||this.triggerEvent("onConfirmTap")},noop:function(){},onMongoTap:function(){this.triggerEvent("onMongoTap")}}});
},{isPage:false,isComponent:true,currentFile:'pages/async-packages/common-comps/components/base-contract-dialog/base-contract-dialog.js'});require("pages/async-packages/common-comps/components/base-contract-dialog/base-contract-dialog.js");