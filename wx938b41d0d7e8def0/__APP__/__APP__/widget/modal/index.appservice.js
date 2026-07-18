$gwx_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_29 || [];
function gz$gwx_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dm-modal'])
Z([a,[3,'display:'],[[2,'?:'],[[7],[3,'isShow']],[1,'block'],[1,'none']]])
Z([[7],[3,'hasMask']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_29=true;
var x=['./widget/modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_29_1()
var oZE=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var x1E=_v()
_(oZE,x1E)
if(_oz(z,2,e,s,gg)){x1E.wxVkey=1
}
var o2E=_n('slot')
_(oZE,o2E)
x1E.wxXCkey=1
_(r,oZE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['widget/modal/index.wxml'] = [$gwx_XC_29, './widget/modal/index.wxml'];else __wxAppCode__['widget/modal/index.wxml'] = $gwx_XC_29( './widget/modal/index.wxml' );
	;__wxRoute = "widget/modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="widget/modal/index.js";define("widget/modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault").default,i=(t(require("../../lib/regenerator.js")),t(require("../../alita_node/@ali/alita-api/lib/api")));Component({properties:{height:{type:Number,value:1e3},width:{type:Number,value:0},topLeftRadius:{type:Number,value:0},topRightRadius:{type:Number,value:0},bottomLeftRadius:{type:Number,value:0},bottomRightRadius:{type:Number,value:0},hasMask:{type:Boolean,value:!0},position:{type:String,value:"bottom"},background:{type:String,value:"#FFFFFF"}},data:{isShow:!1,animation:"",modalAnimationData:{},contentAnimationData:{}},ready:function(){this.modalAnimation=i.default.createAnimation({duration:150,timingFunction:"ease-out",delay:0}),this.contentAnimation=i.default.createAnimation({duration:150,timingFunction:"linear",delay:0})},methods:{onTapModal:function(){this.hide("tap")},show:function(){this.triggerEvent("showmodal",{},{bubbles:!0,composed:!0}),this._executeAnimation(!0)},hide:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"methodcall";this._executeAnimation(!1),this.triggerEvent("hidemodal",{from:t},{bubbles:!0,composed:!0})},_bottom_show_animation:function(t){t.translate3d(0,0,0).step()},_bottom_hide_animation:function(t){t.translate3d(0,"100%",0).step()},_center_show_animation:function(t){t.opacity(1).step()},_center_hide_animation:function(t){t.opacity(0).step()},_executeShowAnimation:function(t,i){t.opacity(1).step(),this["_"+this.data.position+"_show_animation"](i),this.setData({modalAnimationData:t.export(),contentAnimationData:i.export()})},_executeHideAnimation:function(t,i){t.opacity(0).step(),this["_"+this.data.position+"_hide_animation"](i),this.setData({modalAnimationData:t.export(),contentAnimationData:i.export()})},_executeAnimation:function(t){var i=this,e=this.modalAnimation,a=this.contentAnimation;t?(this.setData({isShow:!0}),setTimeout((function(){i._executeShowAnimation(e,a)}),40)):(this._executeHideAnimation(e,a),setTimeout((function(){i.setData({isShow:!1})}),190))}}});
},{isPage:false,isComponent:true,currentFile:'widget/modal/index.js'});require("widget/modal/index.js");