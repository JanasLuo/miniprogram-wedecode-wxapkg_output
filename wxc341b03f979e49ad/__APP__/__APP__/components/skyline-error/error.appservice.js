$gwx_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_62 || [];
function gz$gwx_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([a,[3,'ui-error '],[[2,'?:'],[[7],[3,'img']],[[2,'+'],[1,'ui-error-'],[[7],[3,'img']]],[1,'']]])
Z([3,'message'])
Z([3,'messageList'])
Z([[7],[3,'textConfirm']])
Z([[7],[3,'customerIp']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_62=true;
var x=['./components/skyline-error/error.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_62_1()
var oFX=_v()
_(r,oFX)
if(_oz(z,0,e,s,gg)){oFX.wxVkey=1
var cGX=_n('view')
_rz(z,cGX,'class',1,e,s,gg)
var oHX=_v()
_(cGX,oHX)
if(_oz(z,2,e,s,gg)){oHX.wxVkey=1
}
var lIX=_v()
_(cGX,lIX)
if(_oz(z,3,e,s,gg)){lIX.wxVkey=1
}
var aJX=_v()
_(cGX,aJX)
if(_oz(z,4,e,s,gg)){aJX.wxVkey=1
}
var tKX=_v()
_(cGX,tKX)
if(_oz(z,5,e,s,gg)){tKX.wxVkey=1
}
oHX.wxXCkey=1
lIX.wxXCkey=1
aJX.wxXCkey=1
tKX.wxXCkey=1
_(oFX,cGX)
}
oFX.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/skyline-error/error.wxml'] = [$gwx_XC_62, './components/skyline-error/error.wxml'];else __wxAppCode__['components/skyline-error/error.wxml'] = $gwx_XC_62( './components/skyline-error/error.wxml' );
	;__wxRoute = "components/skyline-error/error";__wxRouteBegin = true;__wxAppCurrentFile__="components/skyline-error/error.js";define("components/skyline-error/error.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{isInner:{type:Boolean,value:!1},show:{type:Boolean,value:!1},zindex:{type:Number,value:null},img:{type:String,value:""},message:{type:String,value:""},messageList:{type:Array,value:""},textConfirm:{type:String,value:""},type:{type:String,value:""},customerIp:{type:String,value:""},bgColor:{type:String,value:""},btnStyle:{type:String,value:""},countDown:{type:Number,value:0,observer:function(t){if(0!==t){var e=t;this.setData({countDownText:"".concat(e)});var n=this;this.countDownTimer=setInterval((function(){(e-=1)<=0?(clearInterval(n.countDownTimer),n.triggerEvent("tabErrorBase",{currentTarget:{dataset:{action:"ok",type:n.data.type,persist:"1"}}}),n.setData({countDownText:""})):n.setData({countDownText:"".concat(e)})}),1e3)}else this.setData({countDownText:""})}}},data:{countDownText:""},countDownTimer:0,methods:{_onClickBaseComponent:function(t){this.triggerEvent("tabErrorBase",{currentTarget:t.currentTarget}),clearInterval(this.countDownTimer),this.setData({countDownText:""})}}});
},{isPage:false,isComponent:true,currentFile:'components/skyline-error/error.js'});require("components/skyline-error/error.js");