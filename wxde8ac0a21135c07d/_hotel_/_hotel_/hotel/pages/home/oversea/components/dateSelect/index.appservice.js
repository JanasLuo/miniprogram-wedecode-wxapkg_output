$gwx35_XC_146=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_146 || [];
function gz$gwx35_XC_146_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_146_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_146_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_146_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCalendarClose'])
Z([3,'onCalendarConfirm'])
Z([[6],[[7],[3,'date']],[3,'checkOutDateStr']])
Z([[7],[3,'showCalendar']])
Z([[6],[[7],[3,'date']],[3,'checkInDateStr']])
Z([[7],[3,'timezoneOffset']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_146_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_146_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_146=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_146=true;
var x=['./hotel/pages/home/oversea/components/dateSelect/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_146_1()
var fEUB=_mz(z,'ht-calendar',['bind:CLOSE',0,'bind:CONFIRM',1,'endDate',1,'show',2,'startDate',3,'timezoneOffset',4],[],e,s,gg)
_(r,fEUB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_146";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_146();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/home/oversea/components/dateSelect/index.wxml'] = [$gwx35_XC_146, './hotel/pages/home/oversea/components/dateSelect/index.wxml'];else __wxAppCode__['hotel/pages/home/oversea/components/dateSelect/index.wxml'] = $gwx35_XC_146( './hotel/pages/home/oversea/components/dateSelect/index.wxml' );
	;__wxRoute = "hotel/pages/home/oversea/components/dateSelect/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/home/oversea/components/dateSelect/index.js";define("hotel/pages/home/oversea/components/dateSelect/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../statis/search-page"),t=require("../../../../../npm/@nibfe/hotel-mini-programs-shared/dist/shared.esm-bundler.js"),a="CONFIRM";Component({properties:{dateInfo:{type:Object,value:{},observer:function(){this.formatDate()}},timezoneOffset:{type:Number,value:0}},data:{date:{},showCalendar:!1},methods:{selectDate:function(){this.setData({showCalendar:!0}),e.searchObserver.emit("select_date_oversea")},formatDate:function(){if(this.data.dateInfo.checkInTime&&this.data.dateInfo.checkOutTime){var e=t.DateUtil.date.getBasicDateDesc(this.data.dateInfo.checkInTime,this.data.dateInfo.checkOutTime);this.setData({date:e})}},onCalendarConfirm:function(e){this.triggerEvent(a,e.detail),this.setData({showCalendar:!1})},onCalendarClose:function(){this.setData({showCalendar:!1})}}});
},{isPage:false,isComponent:true,currentFile:'hotel/pages/home/oversea/components/dateSelect/index.js'});require("hotel/pages/home/oversea/components/dateSelect/index.js");