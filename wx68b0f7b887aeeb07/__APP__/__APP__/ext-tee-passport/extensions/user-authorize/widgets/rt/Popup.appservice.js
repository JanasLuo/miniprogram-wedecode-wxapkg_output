$gwx_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_71 || [];
function gz$gwx_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'_tic'])
Z([[7],[3,'protocolIsCloudSlot']])
Z([[7],[3,'protocolSource']])
Z([[2,'==='],[[7],[3,'rmId']],[1,'@passport-tee/user-authorize~DDdJBmWG']])
Z(z[0])
Z([3,'@passport-tee/protocol~Duv5tmrK'])
Z([3,'ui-component'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_71=true;
var x=['./ext-tee-passport/extensions/user-authorize/widgets/rt/Popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_71_1()
var b7R=_mz(z,'b',['bind:_init',0,'protocolIsCloudSlot',1,'protocolSource',1],[],e,s,gg)
var o8R=_v()
_(b7R,o8R)
if(_oz(z,3,e,s,gg)){o8R.wxVkey=1
var x9R=_mz(z,'a',['bind:_init',4,'rmId',1,'slot',2],[],e,s,gg)
_(o8R,x9R)
}
o8R.wxXCkey=1
o8R.wxXCkey=3
_(r,b7R)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ext-tee-passport/extensions/user-authorize/widgets/rt/Popup.wxml'] = [$gwx_XC_71, './ext-tee-passport/extensions/user-authorize/widgets/rt/Popup.wxml'];else __wxAppCode__['ext-tee-passport/extensions/user-authorize/widgets/rt/Popup.wxml'] = $gwx_XC_71( './ext-tee-passport/extensions/user-authorize/widgets/rt/Popup.wxml' );
	;__wxRoute = "ext-tee-passport/extensions/user-authorize/widgets/rt/Popup";__wxRouteBegin = true;__wxAppCurrentFile__="ext-tee-passport/extensions/user-authorize/widgets/rt/Popup.js";define("ext-tee-passport/extensions/user-authorize/widgets/rt/Popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("Bk6F",Object.assign({},require("~/v.js").modules,{Bk6F:function(t,o,r){r.r(o);var e=r("qo/7"),u={mixins:[Object(e.a)("popup")],ud:!0},n=r("9ZMt");o.default=n.default.component(u)},"qo/7":function(t,o,r){r.d(o,"a",function(){return e});function e(t){return{data(){var{cloudDesignConfig:o}=this.ctx.data;return{protocolIsCloudSlot:!!o&&o.replacedSlots.includes("user-auth-protocol-content"),protocolSource:"@ext/authorize/"+t+"_"+Date.now()}}}}}}));
},{isPage:false,isComponent:true,currentFile:'ext-tee-passport/extensions/user-authorize/widgets/rt/Popup.js'});require("ext-tee-passport/extensions/user-authorize/widgets/rt/Popup.js");