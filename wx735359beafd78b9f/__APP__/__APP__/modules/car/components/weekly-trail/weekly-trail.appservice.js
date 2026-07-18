$gwx_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_49 || [];
function gz$gwx_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_49=true;
var x=['./modules/car/components/weekly-trail/weekly-trail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_49_1()
var cDQ=_v()
_(r,cDQ)
if(_oz(z,0,e,s,gg)){cDQ.wxVkey=1
}
cDQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/weekly-trail/weekly-trail.wxml'] = [$gwx_XC_49, './modules/car/components/weekly-trail/weekly-trail.wxml'];else __wxAppCode__['modules/car/components/weekly-trail/weekly-trail.wxml'] = $gwx_XC_49( './modules/car/components/weekly-trail/weekly-trail.wxml' );
	;__wxRoute = "modules/car/components/weekly-trail/weekly-trail";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/components/weekly-trail/weekly-trail.js";define("modules/car/components/weekly-trail/weekly-trail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../@babel/runtime/helpers/slicedToArray");var n=function(){var e=new Date,t=e.getDay(),r=e.getDate(),a=e.getMonth(),n=e.getFullYear(),i=new Date(n,a,r-t+1),s=i.getTime()+36e6,o=i.getTime()+2088e5;return e.getTime()>=s&&e.getTime()<=o},i=function(e){var t=e.totalTravelDistance,r=e.tripDay,a=e.averageSpeed,n=e.highestSpeed,i=e.cityCount,s=e.longestDistance,o="累计行驶".concat((t/1e3).toFixed(0),"km，查看上周出行周报");return i>=2&&s>=100?o="跨越千山万水，查看上周出行周报":n>=130?o="最高时速达到".concat(n,"km/h！查看上周出行周报"):a>=30?o="道路畅通的一周，查看上周出行周报":a>0&&a<=10?o="慢悠悠的一周，查看上周出行周报":r<=2?o="节能减排的一周，查看上周出行周报":o},s=function(e){var t,r,n,i,s,o,l,u,c,p,d=e.wecarId,m=(t=new Date,r=t.getDay(),n=t.getDate(),i=t.getMonth(),s=t.getFullYear(),o=new Date(s,i,n-r-6),l=new Date(s,i,n-r+1),[o.getTime(),l.getTime()-1]),g=a(m,2),h=g[0],f=g[1];return u="trails/weekly/report",c={wecarId:d,startTimeStamp:h,endTimeStamp:f,needTraceDetail:!1},p="post",getApp({allowDefault:!0}).tms.createRequest()[p](u,c).then((function(e){var t=e.errCode,r=e.resData;return 0!==t?Promise.reject(e):Promise.resolve(r)})).catch((function(e){return Promise.reject(e)}))},o=!1;Component({properties:{currentCar:{type:Object,value:{},observer:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};e&&e.wecarId!==(null==t?void 0:t.wecarId)&&this.render(e)}},appName:{type:String,value:""}},data:{display:!1,title:""},methods:{render:function(){var e=arguments,a=this;return r(t.default.mark((function r(){var l,u,c,p,d;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(l=e.length>0&&void 0!==e[0]?e[0]:{},!o){t.next=4;break}return a.setData({display:!1}),t.abrupt("return");case 4:if("mycar"===a.data.appName){t.next=7;break}return a.setData({display:!1}),t.abrupt("return");case 7:if(n()){t.next=10;break}return a.setData({display:!1}),t.abrupt("return");case 10:if(l.config.trails){t.next=13;break}return a.setData({display:!1}),t.abrupt("return");case 13:return u=getApp({allowDefault:!0}),t.next=16,u.tms.getConfig("/mycar/weeklytrail/entry");case 16:if(c=t.sent,c.showEntry){t.next=21;break}return a.setData({display:!1}),t.abrupt("return");case 21:return t.next=23,s(l);case 23:p=t.sent,d=i(p),a.setData({title:d,display:!0}),a.report({4:l.wecarId,26:"E",27:"E024",31:d});case 27:case"end":return t.stop()}}),r)})))()},handleCardTap:function(){var e=this.data.currentCar.wecarId;wx.navigateTo({url:"/modules/trails/pages/weekly/weekly?wecarId=".concat(e,"&from=carIndex")}),this.report({4:e,26:"E",27:"E025",31:this.data.title})},handleClose:function(){var e=this.data.currentCar.wecarId;this.setData({display:!1}),o=!0,this.report({4:e,26:"E",27:"E026",31:this.data.title})},report:function(e){getApp({allowDefault:!0}).tms.getReporter().report(e)}},tmsAutoReport:!0,tmsReportEvents:[{name:"handleCardTap",type:"catch:tap"},{name:"handleClose",type:"catch:tap"}],tmsComponentName:"weekly-trail"});
},{isPage:false,isComponent:true,currentFile:'modules/car/components/weekly-trail/weekly-trail.js'});require("modules/car/components/weekly-trail/weekly-trail.js");