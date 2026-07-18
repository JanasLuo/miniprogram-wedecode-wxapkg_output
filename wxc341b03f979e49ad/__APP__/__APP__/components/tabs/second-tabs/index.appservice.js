$gwx_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_66 || [];
function gz$gwx_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'tabList']],[3,'length']],[1,1]])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'tabList']],[3,'length']],[1,0]],[[6],[[6],[[6],[[7],[3,'tabList']],[[7],[3,'currentIndex']]],[3,'highLights']],[3,'length']]])
Z([[2,'&&'],[[7],[3,'showArrow']],[[7],[3,'isFold']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_66=true;
var x=['./components/tabs/second-tabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_66_1()
var eDY=_v()
_(r,eDY)
if(_oz(z,0,e,s,gg)){eDY.wxVkey=1
}
var bEY=_v()
_(r,bEY)
if(_oz(z,1,e,s,gg)){bEY.wxVkey=1
var oFY=_v()
_(bEY,oFY)
if(_oz(z,2,e,s,gg)){oFY.wxVkey=1
}
oFY.wxXCkey=1
}
eDY.wxXCkey=1
bEY.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/tabs/second-tabs/index.wxml'] = [$gwx_XC_66, './components/tabs/second-tabs/index.wxml'];else __wxAppCode__['components/tabs/second-tabs/index.wxml'] = $gwx_XC_66( './components/tabs/second-tabs/index.wxml' );
	;__wxRoute = "components/tabs/second-tabs/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/tabs/second-tabs/index.js";define("components/tabs/second-tabs/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../utils/rpxTranslate.js"));require("../../../npm/@sgfe/sg-replace-comp/index.js").component({behaviors:[],properties:{tabList:{type:Array,value:[]},currentIndex:{type:Number,value:0,observer:function(e,t){e!==t&&(this.setData({isFold:!0}),this.showArrow())}}},data:{showArrow:!1,isFold:!0},lifetimes:{ready:function(){this.showArrow()}},methods:{handleClick:function(e){var t=e.currentTarget.dataset,r=t.code,s=t.name,i=t.index;i!==this.data.currentIndex&&(this.setData({currentIndex:i}),this.triggerEvent("secondTabClick",{code:r,name:s,index:i}))},unfoldTabRule:function(){this.setData({isFold:!1}),this.triggerEvent("setNavBarHeight")},showArrow:function(){var t=this;setTimeout((function(){t.createSelectorQuery().select(".text-wrap").fields({size:!0},(function(r){r&&((0,e.default)(r.width,"rpx")>585?t.setData({showArrow:!0}):t.setData({showArrow:!1}))})).exec()}),200)}}});
},{isPage:false,isComponent:true,currentFile:'components/tabs/second-tabs/index.js'});require("components/tabs/second-tabs/index.js");