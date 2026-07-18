$gwx5_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_34 || [];
function gz$gwx5_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'backgroundColorTop']])
Z([3,'handlerGobackClick'])
Z(z[0])
Z([[7],[3,'iconTheme']])
Z([[2,'||'],[[7],[3,'textOpacity']],[1,0]])
Z([[6],[[7],[3,'topicinfo']],[3,'topicName']])
Z([[9],[[8],'networkAwait',[[7],[3,'networkAwait']]],[[8],'networkFailed',[[7],[3,'networkFailed']]]])
Z([3,'page-loading'])
Z([a,[3,'cnt-main '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'cnt-main-iphonex'],[1,'']]])
Z([3,'topicinfo.topicDesc'])
Z([3,'descOpenAction'])
Z([3,'main-desc-box'])
Z([[7],[3,'showOpen']])
Z([3,'main-list-box'])
Z([[6],[[6],[[7],[3,'feed']],[3,'list']],[3,'length']])
Z([[6],[[7],[3,'feed']],[3,'list']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[2,'||'],[[2,'>='],[[6],[[6],[[7],[3,'feed']],[3,'list']],[3,'length']],[1,5]],[[6],[[7],[3,'feed']],[3,'isEnd']]])
Z([[6],[[7],[3,'feed']],[3,'isEnd']])
Z([3,'暂无数据'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_34=true;
var x=['./package/pages/topic/index.wxml','/tmpl/loading/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_34_1()
var oBH=e_[x[0]].i
_ai(oBH,x[1],e_,x[0],1,1)
var xCH=_mz(z,'app-navigation',['back',0,'background',1,'bindback',1,'home',2,'iconTheme',3,'textOpacity',4,'title',5],[],e,s,gg)
_(r,xCH)
var oDH=_v()
_(r,oDH)
var fEH=_oz(z,8,e,s,gg)
var cFH=_gd(x[0],fEH,e_,d_)
if(cFH){
var hGH=_1z(z,7,e,s,gg) || {}
var cur_globalf=gg.f
oDH.wxXCkey=3
cFH(hGH,hGH,oDH,gg)
gg.f=cur_globalf
}
else _w(fEH,x[0],4,14)
var oHH=_n('view')
_rz(z,oHH,'class',9,e,s,gg)
var cIH=_v()
_(oHH,cIH)
if(_oz(z,10,e,s,gg)){cIH.wxVkey=1
var oJH=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
var lKH=_v()
_(oJH,lKH)
if(_oz(z,13,e,s,gg)){lKH.wxVkey=1
}
lKH.wxXCkey=1
_(cIH,oJH)
}
var aLH=_n('view')
_rz(z,aLH,'class',14,e,s,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,15,e,s,gg)){tMH.wxVkey=1
var bOH=_v()
_(tMH,bOH)
var oPH=function(oRH,xQH,fSH,gg){
var hUH=_n('topicCard')
_rz(z,hUH,'itemdata',18,oRH,xQH,gg)
_(fSH,hUH)
return fSH
}
bOH.wxXCkey=4
_2z(z,16,oPH,e,s,gg,bOH,'item','index','index')
var eNH=_v()
_(tMH,eNH)
if(_oz(z,19,e,s,gg)){eNH.wxVkey=1
var oVH=_n('list-loading')
_rz(z,oVH,'isEnd',20,e,s,gg)
_(eNH,oVH)
}
eNH.wxXCkey=1
eNH.wxXCkey=3
}
else{tMH.wxVkey=2
var cWH=_n('list-nodata')
_rz(z,cWH,'text',21,e,s,gg)
_(tMH,cWH)
}
tMH.wxXCkey=1
tMH.wxXCkey=3
tMH.wxXCkey=3
_(oHH,aLH)
cIH.wxXCkey=1
_(r,oHH)
oBH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/pages/topic/index.wxml'] = [$gwx5_XC_34, './package/pages/topic/index.wxml'];else __wxAppCode__['package/pages/topic/index.wxml'] = $gwx5_XC_34( './package/pages/topic/index.wxml' );
	;__wxRoute = "package/pages/topic/index";__wxRouteBegin = true;__wxAppCurrentFile__="package/pages/topic/index.js";define("package/pages/topic/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/toConsumableArray"),e=s(require("../../../requests/request.js")),o=s(require("../../../utils/debounce.js")),a=s(require("../../../utils/throttle.js")),n=s(require("../../../utils/dayjs.js")),i=s(require("../../../utils/util.js"));function s(t){return t&&t.__esModule?t:{default:t}}function c(o,a){(a=a||0)<=0&&(o.data.feed.list=[]),o.setData({"feed.loading":!0});var s=o.data,c=s.current,r=s.feed,u=wx.getStorageSync("cachekey.userinfo"),l="",d=0;u&&(l=u.data.session,d=u.data.userid);var p={data:{uc_ticket:l,userid:d,tid:o.data.tid,type:a<=0?0:a,_source:2}};"rec"==o.data.current?(p.data.score=0,p.data.imei=getApp().globalData.openid):1===a&&(p.data.score=r.minScore),e.default["rec"===c?"getTopicByJingXuan":"getTopicByReMen"](p).then((function(e){if(0===e.returncode){var s=e.result.topic||!1,c=e.result.uptopList,u=e.result.list,l=1===e.result.isloadmore;c.forEach((function(t){return t.isTop=!0}));var d=u;"rec"==o.data.current&&0===a&&(d=[].concat(t(c),t(u))),d.map((function(t){return function t(e,o){var a=!0;e._postContent=JSON.parse(e.postContent),e._time=i.default.wenDaTimeDiff(e.createTime,(0,n.default)().format("YYYY-MM-DD HH:mm:ss")),e._postPvAllCount=e.postPvAllCount,e._postPvAllCount>1e4&&(e._postPvAllCount=(e._postPvAllCount/1e4).toFixed(1)+"万");e._postContent.images&&(a=!1);e._postContent.video&&(a=!1);e._postContent.mediaInfo&&(a=!1);if(e._postContent.multiVoteInfo){a=!1;var s=Date.parse(new Date);e._postContent.multiVoteInfo.endTime<=s&&(e._postContent.multiVoteInfo.voteIndex=100)}if(e._postContent.lottery){a=!1;var c=e._postContent.lottery.lotteryTime;e._postContent.lottery._lotteryTime=(0,n.default)(c).format("YYYY-MM-DD HH:mm")}1===e.postType&&e.originPostInfo&&(a=!1,e.originPostInfo=t(e.originPostInfo,1));return e.isText=a,e}(t)})),s&&(s=function(t){t&&(t._topicPvAllCount=t.topicPvAllCount,t._discussCount=t.discussCount,t._topicPvAllCount>1e4&&(t._topicPvAllCount=(t._topicPvAllCount/1e4).toFixed(1)+"万"),t._discussCount>1e4&&(t._discussCount=(t._discussCount/1e4).toFixed(1)+"万"));return t}(s),o.setData({topicinfo:s})),o.setData({"feed.loading":!1,"feed.list":[].concat(t(r.list),t(d)),"feed.isEnd":l},(function(){0===a?(o.setData({networkAwait:!1}),function(t){wx.createSelectorQuery().select("#topicDesc").boundingClientRect().exec((function(e){if(e&&e.length){var o=e[0];750*o.height/o.width>150&&t.setData({descOpened:!1,showOpen:!0})}}))}(o)):-1===a&&wx.stopPullDownRefresh(),function(t,e){var o=t.data.feed,a=o.minScore,n=o.maxScore;e.map((function(t){t.score>n&&(n=t.score),(t.score<a||-1===a)&&(a=t.score)})),t.data.feed.minScore=a,t.data.feed.maxScore=n}(o,u)}))}else-1===a&&wx.stopPullDownRefresh(),o.setData({networkAwait:!1,networkFailed:!0})})).catch((function(t){o.setData({networkAwait:!1,networkFailed:!0})}))}Page({data:{isIphoneX:getApp().globalData.isIphoneX,navigationBarHeight:getApp().globalData.navigationBarHeight,windowHeight:getApp().globalData.windowHeight,iconTheme:"white",rateOpacity:0,navOpacity:0,scrollTopNow:0,networkAwait:!0,networkFailed:!1,showBackTopBtn:!1,showOpen:!1,descOpened:!1,switchs:[{value:"rec",text:"精选",eventid:"autowx_topic_essence_click"},{value:"hot",text:"最热",eventid:"autowx_topic_hot_click"}],current:"rec",feed:{minScore:-1,maxScore:-1,loading:!1,isEnd:!1,list:[]}},onLoad:function(t){this.data.tid=t.tid,this.__scrollTo=(0,a.default)(this._scrollTo,150,{}),getApp().ah_stat().Page.init(),c(this)},reloadData:function(){c(this)},onReady:function(){},onShow:function(){getApp().ah_stat().pvBegin("autowx_topic_pv")},onHide:function(){getApp().ah_stat().pvEnd("autowx_topic_pv")},onUnload:function(){getApp().ah_stat().pvEnd("autowx_topic_pv")},onPageScroll:function(t){this.__scrollTo(t)},onPullDownRefresh:function(){c(this,-1)},onReachBottom:function(){var t=this.data.feed;t.loading||t.isEnd||c(this,1)},onShareAppMessage:function(){var t=this.data.topicinfo,e=t.topicName,o=t.topicDesc,a=t.topicImg;return getApp().globalShareAction({title:o||e,imageUrl:a,path:"/package/pages/topic/index?tid=".concat(this.data.tid)})},_scrollTo:function(t){var e=this.data,o=e.windowHeight,a=e.showBackTopBtn;2*t.scrollTop-o>=0?a||this.setData({showBackTopBtn:!0}):a&&this.setData({showBackTopBtn:!1});var n=this.data.navigationBarHeight,i=(t.scrollTop-n)/n,s=i<=0?0:i<1?i:1;if(!(1===this.data.rateOpacity&&i>1||0===this.data.rateOpacity&&i<0)){var c=1==s||0==s?s:s.toFixed(1);c<=.5?this.setData({iconTheme:"white"}):this.setData({iconTheme:"black"}),this.setData({rateOpacity:s,backgroundColorTop:"rgba(255,255,255,".concat(c,")"),textOpacity:c})}},backPageTop:(0,o.default)((function(){wx.pageScrollTo({scrollTop:0,duration:100})}),300),descOpenAction:(0,o.default)((function(){this.data.showOpen&&this.setData({descOpened:!this.data.descOpened})}),200),switchAction:(0,o.default)((function(t){var e=this,o=this.data.current,a=t.currentTarget.dataset.item;a.value!==o&&this.setData({current:a.value},(function(){getApp().ah_stat().Event.stat("evt","click","".concat(a.eventid),"".concat(a.text)),e.data.feed.minScore=-1,e.data.feed.maxScore=-1,c(e)}))}),200)});
},{isPage:true,isComponent:true,currentFile:'package/pages/topic/index.js'});require("package/pages/topic/index.js");