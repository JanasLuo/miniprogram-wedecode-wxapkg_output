$gwx29_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_23 || [];
function gz$gwx29_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'modalVisible']])
Z([[7],[3,'animation']])
Z([3,'modal-slot'])
Z([[7],[3,'closable']])
Z([3,'handleClickClose'])
Z([3,'modal-icon'])
Z([3,'#333'])
Z([3,'close'])
Z([1,20])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_23=true;
var x=['./zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_23_1()
var o8D=_v()
_(r,o8D)
if(_oz(z,0,e,s,gg)){o8D.wxVkey=1
var x9D=_mz(z,'view',['animation',1,'class',1],[],e,s,gg)
var fAE=_n('slot')
_(x9D,fAE)
var o0D=_v()
_(x9D,o0D)
if(_oz(z,3,e,s,gg)){o0D.wxVkey=1
var cBE=_mz(z,'mp-icon',['bindtap',4,'class',1,'color',2,'icon',3,'size',4],[],e,s,gg)
_(o0D,cBE)
}
o0D.wxXCkey=1
o0D.wxXCkey=3
_(o8D,x9D)
}
o8D.wxXCkey=1
o8D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Modal/index.wxml'] = [$gwx29_XC_23, './zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Modal/index.wxml'];else __wxAppCode__['zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Modal/index.wxml'] = $gwx29_XC_23( './zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Modal/index.wxml' );
	;__wxRoute = "zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Modal/index.js";define("zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,a=require("../../../../@mtfe/weapp-privacy-api/index.js").default;Component(a.__bridge.reactCompHelper({properties:(t={visible:{type:Boolean,value:!1,observer:function(t){this.maskAnimation&&this.updateVisible(t)}},onPressClose:{type:Function,value:function(){}},maskOpacity:{type:Number,value:.6},closable:{type:Boolean,value:!1},maskClosable:{type:Boolean,value:!0},animateable:{type:Boolean,value:!0},duration:{type:Number,value:100}},t.onPressClose={type:Function,value:function(){}},t.onOpen={type:Function,value:function(){}},t.onClose={type:Function,value:function(){}},t.onBeforeOpen={type:Function,value:function(){}},t.onBeforeClose={type:Function,value:function(){}},t.onAnimationEnd={type:Function,value:function(){}},t),data:function(){return{modalVisible:!1,animation:null,maskAnimation:null}},ready:function(){this.animation=a.createAnimation({duration:this.data.duration}),this.maskAnimation=a.createAnimation({duration:100}),this.setData({maskAnimation:this.maskAnimation.export()}),this.updateVisible(this.data.visible)},methods:{setVisible:function(t){var a=this;t?this.data.onBeforeOpen(!0):this.data.onBeforeClose(!1),this.setData({modalVisible:t},(function(){t&&a.data.onOpen?a.data.onOpen(!0):!t&&a.data.onClose&&a.data.onClose(!1)}))},updateVisible:function(t){var n=this;this.data.animateable?t?(this.maskAnimation.opacity(this.data.maskOpacity).step(),this.animation.scale(0).step(),this.setData({animation:this.animation.export(),maskAnimation:this.maskAnimation},(function(){n.setVisible(t),n.animation.scale(1).step(),setTimeout((function(){n.setData({animation:n.animation.export()}),setTimeout((function(){n.data.onAnimationEnd(!0)}),n.data.duration)}),n.data.duration)}))):(this.animation.scale(0).step(),this.setData({animation:this.animation.export()},(function(){setTimeout((function(){n.maskAnimation=a.createAnimation({duration:100}),n.maskAnimation.opacity(0).step(),n.setData({maskAnimation:n.maskAnimation.export()},(function(){setTimeout((function(){n.setVisible(t),n.data.onAnimationEnd(!1)}),100)}))}),n.data.duration)}))):this.setVisible(t)},handleCloseModal:function(){this.data.onPressClose()},handleClickMask:function(){this.data.maskClosable&&this.handleCloseModal()},handleClickClose:function(){this.handleCloseModal(!1),this.data.onPressClose(!1)}}}));
},{isPage:false,isComponent:true,currentFile:'zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Modal/index.js'});require("zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Modal/index.js");