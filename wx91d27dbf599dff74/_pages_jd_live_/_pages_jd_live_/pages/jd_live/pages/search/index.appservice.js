$gwx83_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_52 || [];
function gz$gwx83_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onConfirm'])
Z([3,'onInput'])
Z([3,'search'])
Z([[7],[3,'searchText']])
Z([[2,'==='],[[7],[3,'status']],[1,0]])
Z([3,'onSearch'])
Z(z[5])
Z([[2,'==='],[[7],[3,'status']],[1,1]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'>'],[[6],[[7],[3,'searchResult']],[3,'count']],[1,0]]])
Z([3,'onScroll'])
Z([3,'lodeMore'])
Z([[7],[3,'scrollTop']])
Z([1,false])
Z([a,[3,'height: calc(100vh - '],[[2,'+'],[[2,'+'],[[7],[3,'barTop']],[1,32]],[1,6]],[3,'px)']])
Z([[9],[[9],[[9],[[9],[[8],'title',[1,'相关直播']],[[8],'result',[[7],[3,'searchResult']]]],[[8],'isNoMore',[[7],[3,'isNoMore']]]],[[8],'mtest',[[7],[3,'mtest']]]],[[8],'keyword',[[7],[3,'searchText']]]])
Z([3,'Wrapper'])
Z([[7],[3,'showBackTopImage']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[7],[3,'loading']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'==='],[[6],[[7],[3,'searchResult']],[3,'count']],[1,0]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'status']],[1,2]],[[2,'>'],[[6],[[7],[3,'defaultResult']],[3,'count']],[1,0]]])
Z([[9],[[9],[[9],[[9],[[8],'title',[1,'推荐直播']],[[8],'result',[[7],[3,'defaultResult']]]],[[8],'isNoMore',[1,true]]],[[8],'mtest',[[7],[3,'mtest']]]],[[8],'keyword',[[7],[3,'searchText']]]])
Z(z[15])
Z([[2,'==='],[[7],[3,'status']],[1,3]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_52=true;
var x=['./pages/jd_live/pages/search/index.wxml','wrapperTpl.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_52_1()
var l9L=e_[x[0]].i
_ai(l9L,x[1],e_,x[0],1,1)
var xEM=_mz(z,'search',['bind:confirm',0,'bind:input',1,'class',1,'value',2],[],e,s,gg)
_(r,xEM)
var a0L=_v()
_(r,a0L)
if(_oz(z,4,e,s,gg)){a0L.wxVkey=1
var oFM=_n('view')
var fGM=_n('history-word')
_rz(z,fGM,'bind:search',5,e,s,gg)
_(oFM,fGM)
var cHM=_n('hot-words')
_rz(z,cHM,'bind:search',6,e,s,gg)
_(oFM,cHM)
_(a0L,oFM)
}
var tAM=_v()
_(r,tAM)
if(_oz(z,7,e,s,gg)){tAM.wxVkey=1
}
var eBM=_v()
_(r,eBM)
if(_oz(z,8,e,s,gg)){eBM.wxVkey=1
var hIM=_mz(z,'scroll-view',['enhanced',-1,'scrollAnchoring',-1,'scrollWithAnimation',-1,'scrollY',-1,'bind:scroll',9,'bind:scrolltolower',1,'scrollTop',2,'showScrollbar',3,'style',4],[],e,s,gg)
var oLM=_v()
_(hIM,oLM)
var lMM=_oz(z,15,e,s,gg)
var aNM=_gd(x[0],lMM,e_,d_)
if(aNM){
var tOM=_1z(z,14,e,s,gg) || {}
var cur_globalf=gg.f
oLM.wxXCkey=3
aNM(tOM,tOM,oLM,gg)
gg.f=cur_globalf
}
else _w(lMM,x[0],44,10)
var oJM=_v()
_(hIM,oJM)
if(_oz(z,16,e,s,gg)){oJM.wxVkey=1
}
var cKM=_v()
_(hIM,cKM)
if(_oz(z,17,e,s,gg)){cKM.wxVkey=1
}
oJM.wxXCkey=1
cKM.wxXCkey=1
_(eBM,hIM)
}
var bCM=_v()
_(r,bCM)
if(_oz(z,18,e,s,gg)){bCM.wxVkey=1
var ePM=_v()
_(bCM,ePM)
if(_oz(z,19,e,s,gg)){ePM.wxVkey=1
var bQM=_v()
_(ePM,bQM)
var oRM=_oz(z,21,e,s,gg)
var xSM=_gd(x[0],oRM,e_,d_)
if(xSM){
var oTM=_1z(z,20,e,s,gg) || {}
var cur_globalf=gg.f
bQM.wxXCkey=3
xSM(oTM,oTM,bQM,gg)
gg.f=cur_globalf
}
else _w(oRM,x[0],75,12)
}
ePM.wxXCkey=1
}
var oDM=_v()
_(r,oDM)
if(_oz(z,22,e,s,gg)){oDM.wxVkey=1
}
a0L.wxXCkey=1
a0L.wxXCkey=3
tAM.wxXCkey=1
eBM.wxXCkey=1
bCM.wxXCkey=1
oDM.wxXCkey=1
l9L.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/pages/search/index.wxml'] = [$gwx83_XC_52, './pages/jd_live/pages/search/index.wxml'];else __wxAppCode__['pages/jd_live/pages/search/index.wxml'] = $gwx83_XC_52( './pages/jd_live/pages/search/index.wxml' );
	;__wxRoute = "pages/jd_live/pages/search/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/pages/search/index.js";define("pages/jd_live/pages/search/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(t[i]=a[i])}return t},a=require("../../../../bases/page"),i=t(require("../../self_npm/@jd/mp-recycle-view/index")),o=t(require("../../self_npm/miniprogram-computed/index")),s=t(require("../../components/search/historyCache")),n=require("../../api/common"),r=t(require("../../utils/mping")),c={initial:0,search:1,result:2,empty:3};new a.JDPage({behaviors:[o.default],data:{barTop:0,barWidth:0,searchText:"",pageNo:1,status:c.initial,associationalWords:[],searchResult:[],isNoMore:!1,scrollHeight:0,loading:!1,mtest:"",showBackTopImage:!1,scrollTop:0},onLoad:function(){var t=wx.getMenuButtonBoundingClientRect(),e=t.top,a=t.left,i=t.height,o=t.bottom,s=e+(i-32)/2,n=a;console.log(e,a,i,o),this.setData({barTop:s,barWidth:n}),this.expoList=[]},onReady:function(){},onShow:function(){r.default.pv({pageId:"WJDLive_Search"})},onUnload:function(){r.default.pageUnload()},onHide:function(){r.default.pageUnload()},onConfirm:function(t){var e=t.detail.value;r.default.click({eventId:"WJDLive_Search_Search",payload:{keyword:e},event:t}),this.goSearch(e)},onInput:function(t){var e=this,a=t.detail.value;this.setData({searchText:a},function(){return e.getAssociationalWords()})},onSearch:function(t){var e=this,a=t.detail.word;this.$setTimeout(function(){e.goSearch(a)},100)},goSearch:function(t){var e=this,a=t.trim();if(!a)return wx.showToast({title:"关键词不能为空",icon:"none"}),void this.setData({searchText:a});wx.showLoading({title:"搜索中...",mask:!0}),this.setData({searchText:a,pageNo:1,isNoMore:!1},function(){e.getSearchResult()}),s.default.add(t)},creatKey:function(){return(arguments.length>0&&void 0!==arguments[0]?arguments[0]:[]).map(function(t){var a=[];return a.push(t.liveId),a.push(t.templateType),t.sku&&a.push(t.sku),t.skus&&t.skus[0]&&a.push(t.skus[0].sku),e({},t,{key:a.join("_")})})},creatResult:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=this.creatKey(t.sectionData);return{firstLine:e.filter(function(t,e){return e%2==0}),secondLine:e.filter(function(t,e){return e%2==1}),total:e,count:e.length}},addResult:function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},a=t.total.concat(this.creatKey(e.sectionData));return{firstLine:a.filter(function(t,e){return e%2==0}),secondLine:a.filter(function(t,e){return e%2==1}),total:a,count:t.count+a.length}},getSearchResult:function(){var t=this,e=this.data,a=e.pageNo,i=e.searchText,o={page:a,keyword:i};this.setData({loading:!0}),(0,n.getLiveSearchToM)(o).then(function(e){var i=e.code,o=e.subCode,s=e.data,r=e.mtest;if(wx.hideLoading(),i===n.SUCCESS_CODE&&o===n.SUCCESS_CODE){var u=s.find(function(t){return 1===t.sectionType}),h=s.find(function(t){return 2===t.sectionType});if(1===a){var l=t.creatResult(u),d=t.creatResult(h);t.setData({mtest:r,searchResult:l,defaultResult:d,status:l.count>0||d.count>0?c.result:c.empty})}else u&&u.sectionData&&u.sectionData.length>0?t.setData({searchResult:t.addResult(t.data.searchResult,u)}):t.setData({isNoMore:!0})}else 1===a?t.setData({status:c.empty}):wx.showToast({title:"遇到点小问题，请稍后再试~",icon:"none"});t.setData({loading:!1})})},getAssociationalWords:function(){var t=this,e=this.data.searchText;if(e){var a={keyword:e};(0,n.getAssociationalWordToM)(a).then(function(e){var a=e.code,i=e.subCode,o=e.data;a===n.SUCCESS_CODE&&i===n.SUCCESS_CODE&&t.setData({associationalWords:o,status:c.search})})}else this.setData({associationalWords:[],status:c.initial})},onTapBack:function(){wx.navigateBack()},onTapAssociationalWordItem:function(t){var e=t.currentTarget.dataset,a=e.item,i=e.idx;this.goSearch(a),r.default.click({eventId:"WJDLive_Search_AssociativeWord",payload:{keyword:a,position:i},event:t})},recycleViewReady:function(){this.ctx=(0,i.default)({id:"recycleId",dataKey:"recycleList",page:this,itemSize:function(t){return 1===t.templateType||3===t.templateType?{width:this.transformRpx(750),height:this.transformRpx(360)+this.transformRpx(30)+(t.isFirst?this.transformRpx(24):0)}:2===t.templateType?{width:this.transformRpx(750),height:this.transformRpx(510)}:4===t.templateType?{width:this.transformRpx(750),height:this.transformRpx(136)+this.transformRpx(24)+this.transformRpx(24)}:{width:this.transformRpx(750),height:this.transformRpx(0)}}}),this.ctx.append([])},lodeMore:function(){var t=this.data.isNoMore;this.isScrolling||t||(this.isScrolling=!0,this.onScrollToLower())},onScrollToLower:function(){var t=this,e=this.data.pageNo;this.setData({pageNo:e+1},function(){t.getSearchResult(),t.isScrolling=!1})},onScroll:function(t){var e=t.detail;this.data.showBackTopImage||e.scrollTop>=800&&this.setData({showBackTopImage:!0})},onExposure:function(t){var e=t.detail,a=e.eventId,i=e.eventOption;this.expoList.includes(a)||(this.expoList.push(a),r.default.exposure(i))},backToTop:function(){this.setData({scrollTop:0,showBackTopImage:!1})}});
},{isPage:true,isComponent:true,currentFile:'pages/jd_live/pages/search/index.js'});require("pages/jd_live/pages/search/index.js");