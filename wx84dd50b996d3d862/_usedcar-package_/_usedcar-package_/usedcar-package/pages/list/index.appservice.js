$gwx13_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_11 || [];
function gz$gwx13_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([a,[[7],[3,'seriesname']],[3,' '],[[7],[3,'specname']]])
Z([3,'onReaload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'cnt'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'subSwitchClick'])
Z([[7],[3,'subCurrentTab']])
Z([[7],[3,'subSwitchTabs']])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[6],[[7],[3,'usedCarInfo']],[3,'list']],[3,'length']],[1,0]]])
Z([3,'暂无二手车数据'])
Z([[6],[[7],[3,'usedCarInfo']],[3,'list']])
Z([3,'dealerId'])
Z([[6],[[7],[3,'item']],[3,'specid']])
Z([3,'clickTodetail'])
Z([3,'clickInquiry'])
Z([[7],[3,'item']])
Z([[2,'>='],[[6],[[6],[[7],[3,'usedCarInfo']],[3,'list']],[3,'length']],[1,5]])
Z([[2,'||'],[[7],[3,'pageEnd']],[[7],[3,'specid']]])
Z([3,'usedInquiryId'])
Z([[7],[3,'fasle']])
Z([3,'privacyAgree'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_11=true;
var x=['./usedcar-package/pages/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_11_1()
var o4C=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,o4C)
var f5C=_mz(z,'pageLoading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,f5C)
var c6C=_mz(z,'view',['class',6,'hidden',1],[],e,s,gg)
var o8C=_mz(z,'app-subtab-list',['bind:change',8,'current',1,'items',2],[],e,s,gg)
_(c6C,o8C)
var h7C=_v()
_(c6C,h7C)
if(_oz(z,11,e,s,gg)){h7C.wxVkey=1
var c9C=_n('listNodata')
_rz(z,c9C,'text',12,e,s,gg)
_(h7C,c9C)
}
else{h7C.wxVkey=2
var lAD=_v()
_(h7C,lAD)
var aBD=function(eDD,tCD,bED,gg){
var xGD=_v()
_(bED,xGD)
if(_oz(z,15,eDD,tCD,gg)){xGD.wxVkey=1
var oHD=_mz(z,'usedcar',['bind:click',16,'bind:inquiry',1,'itemdata',2],[],eDD,tCD,gg)
_(xGD,oHD)
}
else{xGD.wxVkey=2
}
xGD.wxXCkey=1
xGD.wxXCkey=3
return bED
}
lAD.wxXCkey=4
_2z(z,13,aBD,e,s,gg,lAD,'item','index','dealerId')
var o0C=_v()
_(h7C,o0C)
if(_oz(z,19,e,s,gg)){o0C.wxVkey=1
var fID=_n('listLoading')
_rz(z,fID,'isEnd',20,e,s,gg)
_(o0C,fID)
}
o0C.wxXCkey=1
o0C.wxXCkey=3
}
h7C.wxXCkey=1
h7C.wxXCkey=3
h7C.wxXCkey=3
_(r,c6C)
var cJD=_mz(z,'used-inquiry',['id',21,'safeArea',1],[],e,s,gg)
_(r,cJD)
var hKD=_mz(z,'app-privacy-setting',['bind:agree',23,'id',1],[],e,s,gg)
_(r,hKD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['usedcar-package/pages/list/index.wxml'] = [$gwx13_XC_11, './usedcar-package/pages/list/index.wxml'];else __wxAppCode__['usedcar-package/pages/list/index.wxml'] = $gwx13_XC_11( './usedcar-package/pages/list/index.wxml' );
	;__wxRoute = "usedcar-package/pages/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="usedcar-package/pages/list/index.js";define("usedcar-package/pages/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),i=r(require("../../../service/location.js")),t=r(require("../../../requests/request.js")),a=r(require("../../../utils/debounce.js")),n=r(require("../../../utils/util.js")),s=require("./data.js");function r(e){return e&&e.__esModule?e:{default:e}}var o=getApp().globalData.navigationBarHeight;function d(i){i.setData({pageLoading:!0});var a=i.data,n=(a.pid,a.cityid),s=a.seriesid,r=a.specid,o=a.subCurrentTab,d=a.usedCarInfo,c=d.pageindex,u=d.pagesize,l=d.list,p={data:{_appid:"miniprogram",orderid:o,seriesid:s,pageindex:c,pagesize:u,cityid:n}};r&&(p.data.specid=r,p.data.pagesize=30),t.default.getSeriesErshouList(p).then((function(t){if(0===t.returncode){var a=t.result.list;(a||[]).forEach((function(e){e.mark&&(e.mark=e.mark.replace(/\//g," / ")),e.submark&&(e.submark=e.submark.split(","))})),r&&a&&1==a.length&&(a=a.filter((function(e){return e.specid}))),c>1&&l.filter((function(e){return!e.specid})).length>0&&(a=a.filter((function(e){return e.specid}))),i.setData({"usedCarInfo.list":1===c?a:[].concat(e(l),e(a)),"usedCarInfo.pageindex":a.length<u?c:c+1,pageEnd:a.length<u,pageLoading:!1},(function(){i.erCarObserverInquiry(),1===c&&(wx.pageScrollTo({scrollTop:0,duration:0}),i.setData({networkAwait:!1,networkFailed:!1}))}))}else i.setData({networkAwait:!1,networkFailed:!1,pageLoading:!1,pageEnd:!0})})).catch((function(){i.setData({networkAwait:!1,networkFailed:!0,pageLoading:!1,pageEnd:!0})}))}Page({data:{navigationBarHeight:o,networkAwait:!0,networkFailed:!1,pageEnd:!1,pageLoading:!1,subSwitchTabs:s.submenu,subCurrentTab:"0",usedCarInfo:{pageindex:1,pagesize:10,list:[]}},onLoad:function(e){var t=this;getApp().AH_STAT.Event.stat("evt","pv","auto_mini_usedcar_carlist_pv",{seriesid:e.seriesid||0}),this.options=e,i.default.getArea().then((function(e){t.setData({cityid:e.cityid,pid:e.provinceid},(function(){t.onReaload()}))}))},onReady:function(){},onReaload:function(){var e=this,i=this.options,t=i.seriesid,a=i.seriesname,n=i.specid,s=i.specname,r=i.linkid;this.data.linkid=r,this.setData({seriesid:t,seriesname:a||"汽车之家",specid:n||0,specname:s||"",networkAwait:!0,networkFailed:!1,pageLoading:!1,pageEnd:!1},(function(){d(e)}))},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){var e=this.data,i=e.pageLoading,t=e.pageEnd;i||t||d(this)},onShareTimeline:function(){var e=this.options,i=this.data;return console.log(i),{imageUrl:"https://s.autoimg.cn/quickapp/wx-time-line/share_ershouche_icon.jpg",title:"汽车之家-这里有及时、全面、准确的二手车资讯",query:n.default.setQueryParam(e).replace("?","")}},onShareAppMessage:function(){var e=this.data,i=e.seriesid,t=e.seriesname;return getApp().globalShareAction({title:"汽车之家",imageUrl:"https://s.autoimg.cn/quickapp/wx-time-line/share_ershouche_icon.jpg",path:"/usedcar-package/pages/list/index?seriesid=".concat(i,"&seriesname=").concat(t)})},subSwitchClick:(0,a.default)((function(e){var i=this,t=e.detail.key;this.setData({subCurrentTab:t,"usedCarInfo.pageindex":1},(function(){d(i)}))}),300),clickTodetail:(0,a.default)((function(e){var i=this.data.linkid,t=e.detail.infoid;wx.navigateTo({url:"/usedcar-package/pages/carinfo/index?id=".concat(t,"&linkid=").concat(i)}),this.options.specid?getApp().ah_stat().Event.stat("evt","click","chexing_ershouche_doufukuai_list_click",t):getApp().ah_stat().Event.stat("evt","click","ershouche_doufu_list_click",t)}),300),clickInquiry:(0,a.default)((function(e){var i=this.data.linkid,t=e.detail.infoid,a=e.currentTarget.dataset.index,n=this.selectComponent("#usedInquiryId");getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:i,position:a}),n.showClick({infoid:t,linkid:i})}),300),erCarObserverInquiry:function(){var e=this;this.__observerCard&&this.__observerCard.disconnect(),this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport({bottom:0}).observe(".usedItem",(function(i){if(0!=i.intersectionRatio){var t=i.dataset.index;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:e.data.linkid,position:t||0})}}))}});
},{isPage:true,isComponent:true,currentFile:'usedcar-package/pages/list/index.js'});require("usedcar-package/pages/list/index.js");