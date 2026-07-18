$gwx16_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_16 || [];
function gz$gwx16_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'count-down-container'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isEnd']]],[[7],[3,'needDay']]])
Z([[2,'!'],[[7],[3,'isEnd']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_16=true;
var x=['./mt/components/food/poi-goods-shelf/count-down/count-down.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_16_1()
var lOK=_n('view')
_rz(z,lOK,'class',0,e,s,gg)
var aPK=_v()
_(lOK,aPK)
if(_oz(z,1,e,s,gg)){aPK.wxVkey=1
}
var tQK=_v()
_(lOK,tQK)
if(_oz(z,2,e,s,gg)){tQK.wxVkey=1
}
aPK.wxXCkey=1
tQK.wxXCkey=1
_(r,lOK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/components/food/poi-goods-shelf/count-down/count-down.wxml'] = [$gwx16_XC_16, './mt/components/food/poi-goods-shelf/count-down/count-down.wxml'];else __wxAppCode__['mt/components/food/poi-goods-shelf/count-down/count-down.wxml'] = $gwx16_XC_16( './mt/components/food/poi-goods-shelf/count-down/count-down.wxml' );
	;__wxRoute = "mt/components/food/poi-goods-shelf/count-down/count-down";__wxRouteBegin = true;__wxAppCurrentFile__="mt/components/food/poi-goods-shelf/count-down/count-down.js";define("mt/components/food/poi-goods-shelf/count-down/count-down.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{countDownTime:{type:Number,value:0},textColor:{type:String,value:"transparent"},fontSize:{type:String,value:"24"},needDay:{type:Boolean,value:!1}},lifetimes:{attached:function(){var t=this;this.setData({lastTime:this.initTime(this.properties.countDownTime)},(function(){t.tick(),t.timeFormat(t.data.lastTime)}))},detached:function(){clearTimeout(this.data.timer)}},data:{timer:0,day:0,hour:"00",min:"00",sec:"00",lastTime:0,strPrefix:"仅剩",isEnd:!1},methods:{initTime:function(t){var e,i=0;try{i=new Date(Number(t)).getTime()}catch(t){throw new Error("invalid target properties",t)}return(e=i-(new Date).getTime())<0?0:e},addZero:function(t){return t>=10?"".concat(t):"0".concat(t)},timeFormat:function(t){var e=864e5,i=Math.floor(t/e),a=Math.floor((t-i*e)/36e5),n=Math.floor((t-i*e-36e5*a)/6e4),o=Math.floor((t-i*e-36e5*a-6e4*n)/1e3);this.setData({day:i,hour:this.addZero(a),min:this.addZero(n),sec:this.addZero(o)})},tick:function(){var t=this,e=this.data.lastTime;this.data.timer=setTimeout((function(){e<1e3?(clearTimeout(t.data.timer),t.setData({lastTime:0},(function(){t.timeFormat(e),t.onEnd&&t.onEnd()}))):(e-=1e3,t.setData({lastTime:e},(function(){t.timeFormat(e),t.tick()})))}),1e3)},onEnd:function(){this.setData({strPrefix:"已结束",isEnd:!0})}}});
},{isPage:false,isComponent:true,currentFile:'mt/components/food/poi-goods-shelf/count-down/count-down.js'});require("mt/components/food/poi-goods-shelf/count-down/count-down.js");