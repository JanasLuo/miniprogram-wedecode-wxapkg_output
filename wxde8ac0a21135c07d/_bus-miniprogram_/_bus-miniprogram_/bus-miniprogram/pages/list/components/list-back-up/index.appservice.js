$gwx72_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_44 || [];
function gz$gwx72_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'item'])
Z([[7],[3,'_backUpList']])
Z([3,'index'])
Z([3,'selectDate'])
Z([3,'back-up-bus'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'ticketPrice']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_44=true;
var x=['./bus-miniprogram/pages/list/components/list-back-up/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_44_1()
var oNR=_v()
_(r,oNR)
var lOR=function(tQR,aPR,eRR,gg){
var oTR=_mz(z,'view',['catchtap',3,'class',1,'data-value',2],[],tQR,aPR,gg)
var xUR=_v()
_(oTR,xUR)
if(_oz(z,6,tQR,aPR,gg)){xUR.wxVkey=1
}
xUR.wxXCkey=1
_(eRR,oTR)
return eRR
}
oNR.wxXCkey=2
_2z(z,1,lOR,e,s,gg,oNR,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/list/components/list-back-up/index.wxml'] = [$gwx72_XC_44, './bus-miniprogram/pages/list/components/list-back-up/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/list/components/list-back-up/index.wxml'] = $gwx72_XC_44( './bus-miniprogram/pages/list/components/list-back-up/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/list/components/list-back-up/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/list/components/list-back-up/index.js";define("bus-miniprogram/pages/list/components/list-back-up/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../../npm/date-fns/format/index.js")),a=e(require("../../../../common/lx")),r=e(require("../../../../utils/util"));Component({properties:{backUpList:{type:Array,value:[]}},data:{_backUpList:[]},ready:function(){a.default.trafficModuleView("b_traffic_y4b80kt8_mv")},observers:{backUpList:function(e){var t=this;if(e&&e.length){var r=e.map((function(e){return Object.assign(e,{formDateWeekStr:t.getWeek(e.departureDateStr)})}));r.forEach((function(e){a.default.trafficModuleView("b_traffic_sm3suisr_mv",{go_date:e.departureDateStr,message:e.formDateWeekStr+e.minRemainTicket>10?"有票":"票少"})})),this.setData({_backUpList:r})}}},methods:{getWeek:function(e){var a=(0,t.default)(e,"MM月DD日"),i=new Date(e),u=r.default.getWeekByDate(i);return"".concat(a," ").concat(u)},selectDate:function(e){var t=(e&&e.currentTarget&&e.currentTarget.dataset).value;a.default.trafficModuleClick("b_traffic_sm3suisr_mc",{go_date:t.departureDateStr,message:t.formDateWeekStr+t.minRemainTicket>10?"有票":"票少"}),this.triggerEvent("changeDate",{date:t.departureDateStr})}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/list/components/list-back-up/index.js'});require("bus-miniprogram/pages/list/components/list-back-up/index.js");