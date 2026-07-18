$gwx46_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_15 || [];
function gz$gwx46_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'endTimes']],[[6],[[7],[3,'endTimes']],[3,'length']]])
Z([a,[3,'good-time-value time-'],[[7],[3,'timeStyle']]])
Z([3,'countBg'])
Z([3,'after'])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_15=true;
var x=['./pepper/components/goodItemCountdown/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_15_1()
var bMJ=_v()
_(r,bMJ)
if(_oz(z,0,e,s,gg)){bMJ.wxVkey=1
var oNJ=_n('view')
_rz(z,oNJ,'class',1,e,s,gg)
var xOJ=_n('slot')
_rz(z,xOJ,'name',2,e,s,gg)
_(oNJ,xOJ)
var oPJ=_n('slot')
_rz(z,oPJ,'name',3,e,s,gg)
_(oNJ,oPJ)
_(bMJ,oNJ)
}
bMJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/goodItemCountdown/index.wxml'] = [$gwx46_XC_15, './pepper/components/goodItemCountdown/index.wxml'];else __wxAppCode__['pepper/components/goodItemCountdown/index.wxml'] = $gwx46_XC_15( './pepper/components/goodItemCountdown/index.wxml' );
	;__wxRoute = "pepper/components/goodItemCountdown/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/components/goodItemCountdown/index.js";define("pepper/components/goodItemCountdown/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../utils/pepperGetApp"),i=require("../../utils/time"),t=null;Component({options:{multipleSlots:!0},properties:{endTime:{type:String,value:"",observer:function(e,i){e===i&&i||this.init()}},canBuy:{type:Boolean,value:!0},limitHours:{type:Number,value:24},timeStyle:{type:String,value:"default"},isShowDay:{type:Boolean,value:!1},isMillisecond:{type:Boolean,value:!1},isSingleMillsecond:{type:Boolean,value:!1},isShowDaySpace:{type:Boolean,value:!0}},data:{endTimes:[]},lifetimes:{attached:function(){},detached:function(){var e;null===(e=this._countDown)||void 0===e||e.end()}},methods:{_countDown:null,init:function(){var n=this,o=this.properties||{},l=o.endTime,s=o.canBuy,a=o.limitHours,u=o.isShowDay,r=o.isMillisecond,c=o.isSingleMillsecond;if(t=null!=t?t:(0,e.getPepperApp)(),this._countDown&&(this._countDown.end(),this._countDown=null),l&&s){var d=1e3*parseInt(l,10),p=d-+new Date,h=Math.floor(p/36e5);p>0&&(h<a||!a)?this._countDown=new i.Countdown(d,(function(e){n.onChangeTime(e)}),{isShowDay:u,isMillisecond:r,intervalTime:r?100:1e3,isSingleMillsecond:c}):(p<=0&&this.triggerEvent("onGoodTimeEnd"),this.clearPreState())}else this.clearPreState()},onChangeTime:function(e){var i={endTimes:e};e||(i.isEnd=!0,this.triggerEvent("onGoodTimeEnd")),this.setData(i)},clearPreState:function(){this.data.endTimes&&this.setData({endTimes:null})}}});
},{isPage:false,isComponent:true,currentFile:'pepper/components/goodItemCountdown/index.js'});require("pepper/components/goodItemCountdown/index.js");