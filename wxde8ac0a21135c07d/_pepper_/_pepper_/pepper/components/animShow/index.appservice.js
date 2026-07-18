$gwx46_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_2 || [];
function gz$gwx46_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'_isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_2=true;
var x=['./pepper/components/animShow/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_2_1()
var o6=_v()
_(r,o6)
if(_oz(z,0,e,s,gg)){o6.wxVkey=1
var f7=_n('slot')
_(o6,f7)
}
o6.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/animShow/index.wxml'] = [$gwx46_XC_2, './pepper/components/animShow/index.wxml'];else __wxAppCode__['pepper/components/animShow/index.wxml'] = $gwx46_XC_2( './pepper/components/animShow/index.wxml' );
	;__wxRoute = "pepper/components/animShow/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/components/animShow/index.js";define("pepper/components/animShow/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/toConsumableArray"),e=(require("../../utils/pepperGetApp"),require("../../utils/utils"),null);Component({options:{virtualHost:!1},properties:{isShow:{type:Boolean,value:!1,observer:function(t,e){if(t!==e)return t?this.open():void this.close()}},isCloseAnim:{type:Boolean,value:!0},duration:{type:Number,value:500},timing:{type:String,value:"ease"},initStyle:{type:String,value:"opacity: 0"},keyframes:{type:Array,value:[{opacity:0,ease:"ease-out"},{opacity:1,ease:"ease-out"}]}},data:{_isShow:!1,animationData:{},isNoSuppot:!1},created:function(){null===e&&(e=!1)},attached:function(){},methods:{open:function(){var t=this;if(e){if(!this.data._isShow){var i=this.properties,s=i.duration,o=i.keyframes,a=void 0===o?[]:o;this.timer&&clearTimeout(this.timer),this.timer=setTimeout((function(){t.setData({_isShow:!0},(function(){t.animate("#animShow",a,s,(function(){}))}))}),10)}}else this.setData({_isShow:!0,isNoSuppot:!0})},close:function(){var i=this;if(e){var s=this.properties,o=s.keyframes,a=s.duration;s.isCloseAnim?(this.timer&&clearTimeout(this.timer),this.timer=setTimeout((function(){i.animate("#animShow",t(o).reverse(),a,(function(){i.setData({_isShow:!1})}))}))):this.setData({_isShow:!1})}else this.setData({_isShow:!1,isNoSuppot:!0})}},detached:function(){this.close()}});
},{isPage:false,isComponent:true,currentFile:'pepper/components/animShow/index.js'});require("pepper/components/animShow/index.js");