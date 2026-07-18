$gwx_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_52 || [];
function gz$gwx_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'catchTapEvent'])
Z([3,'pack-fee-rule__wrap'])
Z([3,'product-item-wrap'])
Z([1,true])
Z(z[3])
Z([1,false])
Z([a,[3,'height: '],[[2,'?:'],[[7],[3,'isMax']],[1,'calc( 80vh - 124rpx )'],[1,'auto']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'type']],[1,'order']],[[6],[[7],[3,'list']],[3,'length']]])
Z([[2,'==='],[[7],[3,'type']],[1,'order']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_52=true;
var x=['./components/pack-fee-rule/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_52_1()
var cAW=_mz(z,'view',['catchTap',0,'class',1],[],e,s,gg)
var oBW=_mz(z,'scroll-view',['class',2,'enhanced',1,'scrollY',2,'showScrollbar',3,'style',4],[],e,s,gg)
var lCW=_v()
_(oBW,lCW)
if(_oz(z,7,e,s,gg)){lCW.wxVkey=1
}
var aDW=_v()
_(oBW,aDW)
if(_oz(z,8,e,s,gg)){aDW.wxVkey=1
}
lCW.wxXCkey=1
aDW.wxXCkey=1
_(cAW,oBW)
_(r,cAW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/pack-fee-rule/index.wxml'] = [$gwx_XC_52, './components/pack-fee-rule/index.wxml'];else __wxAppCode__['components/pack-fee-rule/index.wxml'] = $gwx_XC_52( './components/pack-fee-rule/index.wxml' );
	;__wxRoute = "components/pack-fee-rule/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/pack-fee-rule/index.js";define("components/pack-fee-rule/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{type:{type:String,value:"order"},list:{type:Array,value:[]},detail:{type:Object,value:{}}},data:{isMax:!1},lifetimes:{attached:function(){var e=wx.getSystemInfoSync(),t=.8*e.screenHeight,i=e.screenWidth/750,s=50*this.data.list.length,a="order"===this.data.type?(163+s+396)*i:(123+s+287)*i;this.setData({isMax:a>t})}},methods:{onCloseFeeRule:function(){this.triggerEvent("onCloseFeeRule",{})},catchTapEvent:function(){}}});
},{isPage:false,isComponent:true,currentFile:'components/pack-fee-rule/index.js'});require("components/pack-fee-rule/index.js");