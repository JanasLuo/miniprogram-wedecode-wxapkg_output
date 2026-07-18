$gwx29_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_42 || [];
function gz$gwx29_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'bulletVisible']])
Z([3,'empty'])
Z([3,'bullet-container'])
Z([a,[3,'top: '],[[7],[3,'topOffsetRpx']],[3,'rpx']])
Z([[2,'=='],[[7],[3,'direction']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_42=true;
var x=['./zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Bullet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_42_1()
var oPG=_v()
_(r,oPG)
if(_oz(z,0,e,s,gg)){oPG.wxVkey=1
var cQG=_mz(z,'view',['catchtouchmove',1,'class',1,'style',2],[],e,s,gg)
var oRG=_v()
_(cQG,oRG)
if(_oz(z,4,e,s,gg)){oRG.wxVkey=1
var lSG=_n('slot')
_(oRG,lSG)
}
else{oRG.wxVkey=2
var aTG=_n('slot')
_(oRG,aTG)
}
oRG.wxXCkey=1
_(oPG,cQG)
}
oPG.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Bullet/index.wxml'] = [$gwx29_XC_42, './zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Bullet/index.wxml'];else __wxAppCode__['zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Bullet/index.wxml'] = $gwx29_XC_42( './zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Bullet/index.wxml' );
	;__wxRoute = "zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Bullet/index";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Bullet/index.js";define("zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Bullet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@mtfe/weapp-privacy-api/index.js").default;Component(t.__bridge.reactCompHelper({properties:{visible:{type:Boolean,value:!1,observer:function(t){this.updateVisible(t)}},topOffset:{type:Number,value:0,observer:function(t){this.updateTopOffsetRpx(t)}},onPressBackground:{type:Function,value:function(){}},animateable:{type:Boolean,value:!0},duration:{type:Number,value:100},direction:{type:Number,value:0}},data:function(){return{sZ:!0,modalVisible:!1,animation:null,topOffsetRpx:0}},ready:function(){this.updateVisible(this.data.visible)},methods:{empty:function(){},setVisible:function(t){this.setData({bulletVisible:t})},updateTopOffsetRpx:function(t){this.setData({topOffsetRpx:2*t})},updateVisible:function(i){var e=this;this.data.animateable?(this.setData({sZ:!1}),this.animation||(this.animation=t.createAnimation({duration:this.data.duration})),i?(0===this.data.direction?this.animation.translateY("-100%").step():this.animation.translateY("100%").step(),this.setData({animation:this.animation.export()},(function(){e.setVisible(i),e.animation.translateY(0).step(),setTimeout((function(){e.setData({animation:e.animation.export()}),setTimeout((function(){e.setData({sZ:!0})}),e.data.duration)}),0)}))):this.setVisible(i)):this.setVisible(i)},onHandleClickMask:function(){this.data.onPressBackground()}}}));
},{isPage:false,isComponent:true,currentFile:'zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Bullet/index.js'});require("zhenguo/npm/@zhenguo/laputa-mapping-minsu/wxComponents/Bullet/index.js");