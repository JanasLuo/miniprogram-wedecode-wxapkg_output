$gwx31_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx31_XC_7 || [];
function gz$gwx31_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx31_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx31_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx31_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c2b-img'])
Z([3,'https://p0.meituan.net/travelcube/efd4252f5a2aaf3130b2ee538562bfac1852.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx31_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx31_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx31_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx31_XC_7=true;
var x=['./zhenguo-component-filter/npm/@zhenguo/laputa-zhenguo-filter-list/weixin/components/CountDown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx31_XC_7_1()
var oLF=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,oLF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx31_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx31_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo-component-filter/npm/@zhenguo/laputa-zhenguo-filter-list/weixin/components/CountDown/index.wxml'] = [$gwx31_XC_7, './zhenguo-component-filter/npm/@zhenguo/laputa-zhenguo-filter-list/weixin/components/CountDown/index.wxml'];else __wxAppCode__['zhenguo-component-filter/npm/@zhenguo/laputa-zhenguo-filter-list/weixin/components/CountDown/index.wxml'] = $gwx31_XC_7( './zhenguo-component-filter/npm/@zhenguo/laputa-zhenguo-filter-list/weixin/components/CountDown/index.wxml' );
	;__wxRoute = "zhenguo-component-filter/npm/@zhenguo/laputa-zhenguo-filter-list/weixin/components/CountDown/index";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo-component-filter/npm/@zhenguo/laputa-zhenguo-filter-list/weixin/components/CountDown/index.js";define("zhenguo-component-filter/npm/@zhenguo/laputa-zhenguo-filter-list/weixin/components/CountDown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../../../../zhenguo/npm/@zhenguo/cbt-enhancement/injections/component.js").Component)({properties:{remainTime:Number,discountDesc:String,mode:String},data:{timeStr:"",wordPrefix:"后过期",showCountNum:!0},methods:{initCountDownWordPrefix:function(){if("small"===this.data.mode||"big"===this.data.mode)if(this.data.discountDesc&&"string"==typeof this.data.discountDesc){var t=this.data.discountDesc.match(/\d+/g);(null==t?void 0:t.length)>1?this._countDownWordPerfix="":this._countDownWordPerfix="后过期"}else this._countDownWordPerfix="后过期";else this._countDownWordPerfix="后过期"},initTimeStr:function(){var t=this.data.remainTime-(new Date).getTime(),i=this.calcTimeStr(t),e=i.str,o=i.showCountNum,n=i.wordPrefix;this.setData({timeStr:e,showCountNum:o,wordPrefix:n})},calcTimeStr:function(t){if(t<=0)return{str:"00:00:00",showCountNum:!0,wordPrefix:this._countDownWordPerfix};var i=new Date,e=new Date(this.data.remainTime),o=e.getTime()-i.getTime();if(o<=0)return{str:"00:00:00",showCountNum:!0,wordPrefix:this._countDownWordPerfix};if(o<=864e5)return{str:this.formatTimeUnit(Math.floor(o/36e5))+":"+this.formatTimeUnit(Math.floor(o%36e5/6e4))+":"+this.formatTimeUnit(Math.floor(o%6e4/1e3)),showCountNum:!0,wordPrefix:this._countDownWordPerfix};var n=new Date(i.getFullYear(),i.getMonth(),i.getDate()),r=(new Date(e.getFullYear(),e.getMonth(),e.getDate()).getTime()-n.getTime())/864e5,s="";if(1===r)s="明日";else if(2===r)s="后日";else{s=String(e.getMonth()+1).padStart(2,"0")+"月"+String(e.getDate()).padStart(2,"0")+"日"}return{str:s,showCountNum:!1,wordPrefix:"过期"}},formatTimeUnit:function(t){return String(t).padStart(2,"0")},countDown:function(){var t,i=this;if((null!==(t=this.data.countDownTime)&&void 0!==t?t:this._originTime)<=0)return this.triggerEvent("onFinish",{}),void this.setData({timeStr:"00:00:00",showCountNum:!0,wordPrefix:this._countDownWordPerfix});this.timer=setTimeout((function(){var t,e=(null!==(t=i.data.countDownTime)&&void 0!==t?t:i._originTime)-1e3,o=i.calcTimeStr(e),n=o.str,r=o.showCountNum,s=o.wordPrefix;i.setData({countDownTime:e,timeStr:n,showCountNum:r,wordPrefix:s},(function(){i.countDown()}))}),1e3)}},attached:function(){var t=this.data.remainTime;t&&(this.initCountDownWordPrefix(),this._originTime=t-(new Date).getTime(),this.initTimeStr(),this.countDown())},detached:function(){this.timer&&clearTimeout(this.timer)}});
},{isPage:false,isComponent:true,currentFile:'zhenguo-component-filter/npm/@zhenguo/laputa-zhenguo-filter-list/weixin/components/CountDown/index.js'});require("zhenguo-component-filter/npm/@zhenguo/laputa-zhenguo-filter-list/weixin/components/CountDown/index.js");