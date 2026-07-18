$gwx29_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_12 || [];
function gz$gwx29_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_12=true;
var x=['./zhenguo/components/phx-dialog/phx-dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_12_1()
var xOC=_n('slot')
_(r,xOC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/components/phx-dialog/phx-dialog.wxml'] = [$gwx29_XC_12, './zhenguo/components/phx-dialog/phx-dialog.wxml'];else __wxAppCode__['zhenguo/components/phx-dialog/phx-dialog.wxml'] = $gwx29_XC_12( './zhenguo/components/phx-dialog/phx-dialog.wxml' );
	;__wxRoute = "zhenguo/components/phx-dialog/phx-dialog";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/components/phx-dialog/phx-dialog.js";define("zhenguo/components/phx-dialog/phx-dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,e=require("../../npm/@mtfe/weapp-privacy-api/index.js").default;t({properties:{value:{type:Boolean,value:!1,observer:"updateValue"},showZIndex:String,backgroundClr:String},data:{isShow:!1,visiable:!1,backDropAnimation:{},blockAnimation:{}},methods:{updateValue:function(t){t?this.prepareShow():this.prepareHide()},prepareShow:function(){var t=this,i={duration:300,timingFunction:"ease"},n=e.createAnimation(i),a=e.createAnimation(i);n.opacity(0).step({duration:0}),a.opacity(0).translate("-50%","-50%").step({duration:0}),this.setData({isShow:!0,backDropAnimation:n.export(),blockAnimation:a.export()}),e.nextTick((function(){n.opacity(1).step(),a.opacity(1).translate("-50%","-50%").step(),t.setData({backDropAnimation:n.export(),blockAnimation:a.export()})}))},prepareHide:function(){var t=this,i={duration:300,timingFunction:"ease"},n=e.createAnimation(i),a=e.createAnimation(i);n.opacity(0).step(),a.opacity(0).translate("-50%","-50%").step(),this.setData({backDropAnimation:n.export(),blockAnimation:a.export()}),setTimeout((function(){t.setData({isShow:!1})}),300)},hidePopup:function(){this.triggerEvent("hide",{})},onClickMask:function(){this.hidePopup()}}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/components/phx-dialog/phx-dialog.js'});require("zhenguo/components/phx-dialog/phx-dialog.js");