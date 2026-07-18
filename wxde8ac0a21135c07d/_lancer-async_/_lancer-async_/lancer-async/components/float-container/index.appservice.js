$gwx14_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_27 || [];
function gz$gwx14_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'floatBlock']])
Z([3,'_div float-component-wrap'])
Z([[7],[3,'closebutton']])
Z([3,'closeFloatBlock'])
Z([3,'_img'])
Z([[6],[[7],[3,'closeconfig']],[3,'img']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_27=true;
var x=['./lancer-async/components/float-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_27_1()
var fWK=_v()
_(r,fWK)
if(_oz(z,0,e,s,gg)){fWK.wxVkey=1
var cXK=_n('view')
_rz(z,cXK,'class',1,e,s,gg)
var oZK=_n('slot')
_(cXK,oZK)
var hYK=_v()
_(cXK,hYK)
if(_oz(z,2,e,s,gg)){hYK.wxVkey=1
var c1K=_mz(z,'image',['bindtap',3,'class',1,'src',2],[],e,s,gg)
_(hYK,c1K)
}
hYK.wxXCkey=1
hYK.wxXCkey=3
_(fWK,cXK)
}
fWK.wxXCkey=1
fWK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/float-container/index.wxml'] = [$gwx14_XC_27, './lancer-async/components/float-container/index.wxml'];else __wxAppCode__['lancer-async/components/float-container/index.wxml'] = $gwx14_XC_27( './lancer-async/components/float-container/index.wxml' );
	;__wxRoute = "lancer-async/components/float-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/float-container/index.js";define("lancer-async/components/float-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),t=function(e,t){return e?t+"%":t+"rpx"};Component({data:{floatBlock:!0,HEIGHT:"",WIDTH:"",X:"",Y:"",CLOSECONFIG:""},properties:{bfb:{type:Boolean,value:!1},width:{type:Number,observer:function(e){var n=t(this.data.bfb,e);this.setData({WIDTH:n})}},height:{type:Number,observer:function(e){var n=t(this.data.bfb,e);this.setData({HEIGHT:n})}},position:{type:String,value:"mid-mid"},offsetx:{type:Number,observer:function(e){var n=t(this.data.bfb,e);this.setData({X:n})}},offsety:{type:Number,observer:function(e){var n=t(this.data.bfb,e);this.setData({Y:n})}},zindex:{type:Number,value:999},closebutton:{type:Boolean,value:!1},closeconfig:{type:Object,observer:function(e){e.WIDTH=t(this.data.bfb,e.width),e.HEIGHT=t(this.data.bfb,e.height),e.LEFT=t(this.data.bfb,e.left),e.TOP=t(this.data.bfb,e.top),this.setData({CLOSECONFIG:e})}},autoclosebutton:{type:Boolean,value:!1},autocloseconfig:{type:Object,value:{timeNone:0,screenNone:"0.5"}},lancer:Object},screenNoneFlag:null,closeScreenHeight:0,attached:function(){var t=this;e.getSystemInfo({success:function(e){var n=e&&e.windowHeight||600,o=Number(t.data.autocloseconfig.screenNone);t.closeScreenHeight=o*n}})},detached:function(){clearTimeout(this.screenNoneFlag),this.screenNoneFlag=null,this.data.lancer.event.off("PAGE_SCROLL",this.listen)},ready:function(){this.data.autoclosebutton&&this.autoNone()},methods:{closeFloatBlock:function(){this.data.lancer.event.off("PAGE_SCROLL",this.listen),this.screenNoneFlag&&(clearTimeout(this.screenNoneFlag),this.screenNoneFlag=null),this.setData({floatBlock:!1})},autoNone:function(){var e=this,t=this.data.autocloseconfig,n=t.timeNone,o=t.screenNone;n&&n>0&&setTimeout((function(){e.closeFloatBlock()}),1e3*n),this.listen=this.checkAutoScreenNone.bind(this),o&&this.data.lancer.event.on("PAGE_SCROLL",this.listen)},checkAutoScreenNone:function(e){var t=this;this.screenNoneFlag||(this.screenNoneFlag=setTimeout((function(){clearTimeout(t.screenNoneFlag),t.screenNoneFlag=null,e>t.closeScreenHeight&&t.closeFloatBlock()}),300))}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/float-container/index.js'});require("lancer-async/components/float-container/index.js");