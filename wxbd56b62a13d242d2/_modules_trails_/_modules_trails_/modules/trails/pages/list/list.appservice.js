$gwx17_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_28 || [];
function gz$gwx17_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([[7],[3,'ipxClass']])
Z([[7],[3,'noresult']])
Z([[7],[3,'list']])
Z([3,'item.date'])
Z([3,'bookitem'])
Z([[6],[[7],[3,'item']],[3,'list']])
Z([3,'bookitem.sid'])
Z([3,'travel_container'])
Z([[7],[3,'index']])
Z([3,'onTrailItemCheckClick'])
Z([[2,'==='],[[7],[3,'mode']],[1,'modify']])
Z([[7],[3,'bookitem']])
Z([[7],[3,'wecarId']])
Z([[2,'!=='],[[7],[3,'loadWording']],[1,'']])
Z([[2,'!'],[[7],[3,'noresult']]])
Z([a,[3,'bottom-panel '],[[2,'?:'],[[7],[3,'isIPX']],[1,'bottom-panel-ipx'],[1,'']]])
Z([[2,'=='],[[7],[3,'mode']],[1,'normal']])
Z([[2,'=='],[[7],[3,'mode']],[1,'modify']])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_28=true;
var x=['./modules/trails/pages/list/list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_28_1()
var hGH=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var oHH=_v()
_(hGH,oHH)
if(_oz(z,2,e,s,gg)){oHH.wxVkey=1
}
var lKH=_v()
_(hGH,lKH)
var aLH=function(eNH,tMH,bOH,gg){
var xQH=_v()
_(bOH,xQH)
var oRH=function(cTH,fSH,hUH,gg){
var cWH=_n('view')
_rz(z,cWH,'class',8,cTH,fSH,gg)
var oXH=_v()
_(cWH,oXH)
if(_oz(z,9,cTH,fSH,gg)){oXH.wxVkey=1
}
var lYH=_mz(z,'comp-trail-item',['bind:trail-item-check-click',10,'isModifyMode',1,'trail',2,'wecarId',3],[],cTH,fSH,gg)
_(cWH,lYH)
oXH.wxXCkey=1
_(hUH,cWH)
return hUH
}
xQH.wxXCkey=4
_2z(z,6,oRH,eNH,tMH,gg,xQH,'bookitem','index','bookitem.sid')
return bOH
}
lKH.wxXCkey=4
_2z(z,3,aLH,e,s,gg,lKH,'item','index','item.date')
var cIH=_v()
_(hGH,cIH)
if(_oz(z,14,e,s,gg)){cIH.wxVkey=1
}
var oJH=_v()
_(hGH,oJH)
if(_oz(z,15,e,s,gg)){oJH.wxVkey=1
var aZH=_n('view')
_rz(z,aZH,'class',16,e,s,gg)
var t1H=_v()
_(aZH,t1H)
if(_oz(z,17,e,s,gg)){t1H.wxVkey=1
}
var e2H=_v()
_(aZH,e2H)
if(_oz(z,18,e,s,gg)){e2H.wxVkey=1
}
t1H.wxXCkey=1
e2H.wxXCkey=1
_(oJH,aZH)
}
oHH.wxXCkey=1
cIH.wxXCkey=1
oJH.wxXCkey=1
_(r,hGH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/list/list.wxml'] = [$gwx17_XC_28, './modules/trails/pages/list/list.wxml'];else __wxAppCode__['modules/trails/pages/list/list.wxml'] = $gwx17_XC_28( './modules/trails/pages/list/list.wxml' );
	;__wxRoute = "modules/trails/pages/list/list";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/pages/list/list.js";define("modules/trails/pages/list/list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/toConsumableArray"),e=require("../../../../@babel/runtime/helpers/slicedToArray"),a=o(require("../../formatList")),i=o(require("../../TrailsModel")),s=require("../../utils"),n=o(require("../../ipxHelper")),r=o(require("../../tooltip"));function o(t){return t&&t.__esModule?t:{default:t}}n.default.init(),Page({data:{isIPX:n.default.isIPX(),ipxClass:n.default.ipxClass(),list:[],storeList:[],date:"",filterDate:"0000-00",origindate:"2016-01-01",lastdate:"",mode:"normal",checkedArr:[],lastTimeSpan:0,loadWording:""},bindDateChange:function(t){var a=(new Date).getFullYear(),i=t.detail.value.split("-"),s=e(i,1)[0],n="",r="".concat(t.detail.value.replace("-","年-"),"月");n="".concat(s===a?t.detail.value.split("-")[1]:t.detail.value.replace("-","年"),"月"),this.setData({storeList:[],date:r,showDate:n,lastTimeSpan:0}),this.changeDate(t.detail.value),wx.pageScrollTo({scrollTop:0})},getLastDayByMonth:function(t,e){for(var a=31;new Date(t,e-1,a).getDate()!==a;)a-=1;return new Date(t,e-1,a,23,59,59).getTime()},changeDate:function(t,e){var i=this,s=e?this.data.storeList.length:10,n=e?[]:this.data.storeList,o=e?0:this.data.lastTimeSpan,l={lastTimeSpan:o,limit:s,wecarId:this.wecarId};if("0000-00"===t)l.beginTime=0,l.endTime=0;else{var c=t.split("-");l.beginTime=new Date(c[0],c[1]-1).getTime()/1e3,l.endTime=this.getLastDayByMonth(t.split("-")[0],t.split("-")[1])/1e3}r.default.showLoading({mask:!0}),0!==o&&this.setData({loadWording:"正在加载中"}),this.BOOK.travelList(l).then((function(e){var o=n.concat((0,a.default)(e.content)),l={};o.forEach((function(t){l[t.date]?l[t.date].list.push(t):(l[t.date]={},l[t.date].date=t.date,l[t.date].list=[t])})),i.setData({filterDate:t,loadWording:o.length>s&&0===e.lastTimeSpan?"已加载全部":"",list:l,storeList:o,noresult:0===o.length,checkedArr:[],lastTimeSpan:e.lastTimeSpan}),r.default.hideLoading()}),(function(t){t.data&&t.data.errCode&&wx.showToast({title:"加载失败：".concat(t.data.err),image:"https://static.img.tai.qq.com/mp/trails/fail.png"})}))},changeMode:function(t){var e=t.currentTarget.dataset.mode;this.setData({mode:e})},onTrailItemCheckClick:function(t){var e=t&&t.detail&&t.detail.id;if(e)if("modify"===this.data.mode){var a=[],i=this.data.list;Object.keys(i).forEach((function(t){for(var s=i[t].list,n=0;n<s.length;n+=1){var r=s[n];r.sid===e&&(r.checked=!r.checked,s[n]=r),r.checked&&a.push(r.sid)}})),this.setData({list:i,checkedArr:a})}else wx.navigateTo({url:"../detail/detail?id=".concat(e,"&wecarId=").concat(this.wecarId)})},deleteBookList:function(){var e=this,a=t(this.data.checkedArr);if(a.length){var i=function(t){e.BOOK.travelRemove(t,e.wecarId).then((function(){if(e.removeFromList(t),a.length)i(a.shift());else{wx.showToast({title:"删除途迹成功"});var s=getCurrentPages();s[s.length-2].setData({hasTrail:!1})}})).catch((function(){wx.showToast({title:"删除失败",image:"https://static.img.tai.qq.com/mp/trails/fail.png"})}))};wx.showModal({title:"提示",content:"确定删除已选择的途迹吗？",success:function(t){t.confirm&&(wx.showLoading({title:"途迹删除中",mask:!0}),i(a.shift()))}})}},removeFromList:function(t){var e=this.data.list,a=this.data.storeList;Object.keys(e).forEach((function(a){e[a].list=e[a].list.filter((function(e){return e.sid!==t})),0===e[a].list.length&&delete e[a]})),a=a.filter((function(e){return e.sid!==t}));var i=this.data.checkedArr.filter((function(e){return e!==t}));this.setData({list:e,storeList:a,checkedArr:i})},fetchDiff:function(){return this},onLoad:function(t){var e=t.wecarId,a=new Date,n=a.getFullYear(),r=a.getMonth()+1;this.BOOK=new i.default,this.setData({showDate:"全部",date:"".concat(n,"年-").concat(r,"月"),lastdate:"".concat(n,"-").concat((0,s.zeroize)(r),"-01")}),this.wecarId=e,this.changeDate("0000-00")},onShow:function(){this.data.storeList.length>0&&this.changeDate(this.data.filterDate,!0),i.default.reportEvt({wecarId:this.wecarId,evtType:"E006"})},onReachBottom:function(){0!==this.data.lastTimeSpan&&this.changeDate(this.data.filterDate)},tmsAutoReport:!0,tmsReportEvents:[{name:"bindDateChange",type:"bind:change"},{name:"onTrailItemCheckClick",type:"bind:trail-item-check-click"},{name:"changeMode",type:"bind:tap"},{name:"deleteBookList",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/trails/pages/list/list.js'});require("modules/trails/pages/list/list.js");