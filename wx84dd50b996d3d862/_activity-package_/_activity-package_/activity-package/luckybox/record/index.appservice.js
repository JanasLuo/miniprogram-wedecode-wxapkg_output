$gwx2_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_40 || [];
function gz$gwx2_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'奖品列表'])
Z([3,'capsuleactivity-list'])
Z([[2,'=='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]])
Z([3,'#ffffff'])
Z([3,'http://www2.autoimg.cn/newsdfs/g1/M04/A6/A3/autohomecar__ChcCQ11UtuCAfnyQAAAvT-7nOSI685.png'])
Z([3,'暂无中奖记录'])
Z([[7],[3,'pageList']])
Z([3,'index'])
Z([3,'capsuleactivity-list-item'])
Z([[6],[[7],[3,'item']],[3,'createdSTime']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'giftType']],[1,1]])
Z([3,'closeEditAddress'])
Z([3,'https://z.autoimg.cn/miniprogram_service/wxapp/luckyball/popup-close.png'])
Z(z[0])
Z([3,'background: transparent;'])
Z([[2,'&&'],[[7],[3,'isShowEditAddress']],[[7],[3,'lotteryResult']]])
Z([3,'200'])
Z([3,'1'])
Z([[7],[3,'isShowEditAddress']])
Z(z[13])
Z([3,'addressSuccess'])
Z([[6],[[7],[3,'lotteryResult']],[3,'recordId']])
Z([[7],[3,'lotteryResult']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_40=true;
var x=['./activity-package/luckybox/record/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_40_1()
var bAH=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,bAH)
var oBH=_n('view')
_rz(z,oBH,'class',3,e,s,gg)
var xCH=_v()
_(oBH,xCH)
if(_oz(z,4,e,s,gg)){xCH.wxVkey=1
var oDH=_mz(z,'list-nodata',['color',5,'logo',1,'text',2],[],e,s,gg)
_(xCH,oDH)
}
else{xCH.wxVkey=2
var fEH=_v()
_(xCH,fEH)
var cFH=function(oHH,hGH,cIH,gg){
var lKH=_n('view')
_rz(z,lKH,'class',10,oHH,hGH,gg)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,11,oHH,hGH,gg)){aLH.wxVkey=1
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,12,oHH,hGH,gg)){tMH.wxVkey=1
}
aLH.wxXCkey=1
tMH.wxXCkey=1
_(cIH,lKH)
return cIH
}
fEH.wxXCkey=2
_2z(z,8,cFH,e,s,gg,fEH,'item','index','index')
}
xCH.wxXCkey=1
xCH.wxXCkey=3
_(r,oBH)
var eNH=_mz(z,'van-popup',['bind:close',13,'closeIcon',1,'closeable',2,'customStyle',3,'show',4,'zIndex',5],[],e,s,gg)
var bOH=_n('pop')
_rz(z,bOH,'title',19,e,s,gg)
var oPH=_v()
_(bOH,oPH)
if(_oz(z,20,e,s,gg)){oPH.wxVkey=1
var xQH=_mz(z,'address',['bind:close',21,'bind:success',1,'recordId',2,'result',3],[],e,s,gg)
_(oPH,xQH)
}
oPH.wxXCkey=1
oPH.wxXCkey=3
_(eNH,bOH)
_(r,eNH)
var oRH=_n('app-privacy-setting')
_rz(z,oRH,'id',25,e,s,gg)
_(r,oRH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['activity-package/luckybox/record/index.wxml'] = [$gwx2_XC_40, './activity-package/luckybox/record/index.wxml'];else __wxAppCode__['activity-package/luckybox/record/index.wxml'] = $gwx2_XC_40( './activity-package/luckybox/record/index.wxml' );
	;__wxRoute = "activity-package/luckybox/record/index";__wxRouteBegin = true;__wxAppCurrentFile__="activity-package/luckybox/record/index.js";define("activity-package/luckybox/record/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/defineProperty"),i=require("../../../@babel/runtime/helpers/objectSpread2"),s=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=c(t);if(a&&a.has(e))return a.get(e);var r={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var s=n?Object.getOwnPropertyDescriptor(e,i):null;s&&(s.get||s.set)?Object.defineProperty(r,i,s):r[i]=e[i]}r.default=e,a&&a.set(e,r);return r}(require("../../api/api")),o=(e=require("../../../utils/dayjs.js"))&&e.__esModule?e:{default:e},u=require("../../../service/activity-helper.js");function c(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(c=function(e){return e?a:t})(e)}Page({data:{pageLoading:!1,pageEnd:!1,pageIndex:1,pageSize:20,pageList:[]},onLoad:function(e){(0,u.setLotteryActivityId)(4),this.getList(0),getApp().AH_STAT.Event.stat("evt","pv","auto_gacha_my_page_pv",e)},onReachBottom:function(){var e=this.data,t=e.pageLoading,a=e.pageEnd;t||a?(console.log("pageLoading",t),console.log("pageEnd",a)):this.getList()},addAddress:function(e){var t=e.currentTarget.dataset,a=t.index,r=t.item;this.setData({lotteryResult:i(i({},r),{},{_index:a}),isShowEditAddress:!0})},addressSuccess:function(e){var t=e.detail,a=t.current,r=t.data,s="pageList[".concat(a,"]"),o=this.data.pageList[a];this.setData(n({},s,i(i({},o),r)))},closeEditAddress:function(){this.setData({isShowEditAddress:!1})},getList:function(){var e=this;return r(t().mark((function r(){var n,i,u,c,d,p,g;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.data,i=n.pageList,u=n.pageIndex,c=n.pageSize,e.data.pageLoading=!0,e.setData({pageLoading:!0}),t.prev=3,t.next=6,s.getUserRecord({page:u,size:c});case 6:if(!(d=t.sent).returncode&&d.result){t.next=9;break}throw d;case 9:if(!Array.isArray(d.result)){t.next=15;break}if(d.result.length){t.next=12;break}throw d;case 12:return p=d.result.map((function(e){return e.createdSTimeFormat=(0,o.default)(e.createdSTime).format("YYYY-MM-DD HH:mm:ss"),e})),e.setData({pageList:[].concat(a(i),a(p)),pageIndex:p.length<c?u:u+1,pageEnd:p.length<c}),t.abrupt("return");case 15:if(d.result.totalcount){t.next=17;break}throw d;case 17:g=d.result.list.map((function(e){return e.createdSTimeFormat=(0,o.default)(e.createdSTime).format("YYYY-MM-DD HH:mm:ss"),e})),e.setData({pageList:[].concat(a(i),a(g)),pageIndex:g.length<c?u:u+1,pageEnd:g.length<c}),t.next=23;break;case 21:t.prev=21,t.t0=t.catch(3);case 23:return t.prev=23,e.data.pageLoading=!1,e.setData({pageLoading:!1}),t.finish(23);case 27:case"end":return t.stop()}}),r,null,[[3,21,23,27]])})))()}});
},{isPage:true,isComponent:true,currentFile:'activity-package/luckybox/record/index.js'});require("activity-package/luckybox/record/index.js");