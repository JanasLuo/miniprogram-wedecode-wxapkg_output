$gwx10_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_1 || [];
function gz$gwx10_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isSearchView']])
Z([[2,'&&'],[[6],[[7],[3,'inputKeyword']],[3,'length']],[[7],[3,'needFocus']]])
Z([[2,'==='],[[7],[3,'isSearchView']],[1,false]])
Z([[2,'!'],[[2,'!'],[[7],[3,'currentTabCountries']]]])
Z([[2,'&&'],[[6],[[7],[3,'currentTabCountries']],[3,'hotCountries']],[[2,'>'],[[6],[[6],[[7],[3,'currentTabCountries']],[3,'hotCountries']],[3,'length']],[1,0]]])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_1=true;
var x=['./pages/passenger/shark/countrylist/countrycodes.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_1_1()
var aL=_v()
_(r,aL)
if(_oz(z,0,e,s,gg)){aL.wxVkey=1
var tM=_v()
_(aL,tM)
if(_oz(z,1,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
}
else{aL.wxVkey=2
var eN=_v()
_(aL,eN)
if(_oz(z,3,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(aL,bO)
if(_oz(z,4,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(aL,oP)
if(_oz(z,5,e,s,gg)){oP.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
}
aL.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/passenger/shark/countrylist/countrycodes.wxml'] = [$gwx10_XC_1, './pages/passenger/shark/countrylist/countrycodes.wxml'];else __wxAppCode__['pages/passenger/shark/countrylist/countrycodes.wxml'] = $gwx10_XC_1( './pages/passenger/shark/countrylist/countrycodes.wxml' );
	;__wxRoute = "pages/passenger/shark/countrylist/countrycodes";__wxRouteBegin = true;__wxAppCurrentFile__="pages/passenger/shark/countrylist/countrycodes.js";define("pages/passenger/shark/countrylist/countrycodes.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),require("../../../../@babel/runtime/helpers/Objectentries");var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../cwx/cwx.js"),n="/restapi/soa2/14606/json/getBasicConfigData",r="fetch",a="start",o="success",i="fail",s="hot",c="normal",u="search";function d(t){return wx.j("L40"),t&&"string"==typeof t?t.replace(/\s*/g,""):""}var h=null,l=!1;(0,e.CPage)({pageId:"10650173094",checkPerformance:!0,data:{title:"选择国家或地区",soacountrydata:{},countrydata:{},currentTab:0,toView:"hot",searchValue:"",inputKeyword:"",loadDataFinish:!1,currentCountry:{countryname:"中国大陆",countrycode:"CN",code:86},currentTag:"",currentAppend:"",countryTags:[],selectedCode:86,isSearchView:!1,countryIndexs:[],hotselected:0,needFocus:!0},onReady:function(){e.cwx.setNavigationBarTitle({title:this.title}),this.showLoading(),this.getCountryData()},onLoad:function(t){var e=(null==t?void 0:t.data)||{},n=e.title,r=e.selectedCode,a=e.countrycode,o=e.countryname,i=(null==this?void 0:this.data)||{},s=i.title,c=i.selectedCode,u=i.countrycode,d=i.countryname;this.title=n||s;var h=r||c,l={countryname:o||d,countrycode:a||u,code:h};this.setData({loadDataFinish:!1,selectedCode:h}),this.setData({currentCountry:l})},onUnload:function(){this.hideLoading()},logMetric:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("fin"),this.ubtMetric({name:"296617",value:1,tag:t})},logDevTrace:function(t){wx.j("M22"),this.ubtDevTrace("296089",t)},countryTap:function(t){wx.j("KFr");var e=t.currentTarget.dataset.code;if(this.data.currentCountry.code===e){var n=this.data.currentCountry;return this.invokeCallback(n),void this.navigateBack()}var r,a=t.currentTarget.dataset.section,o=t.currentTarget.dataset.row;"hotCountries"==a?(r=this.data.currentTabCountries.hotCountries[o],this.logMetric({action:s})):"search"==a?(r=this.data.searchResult[o],this.logMetric({action:u})):(r=this.data.currentTabCountries.countryMainList[a][o],this.logMetric({action:c})),this.invokeCallback(r);var i=r||{},d=i.code,h=i.countryname;this.ubtTrace("296622",h),this.logDevTrace({selectFrom:a,selectInfo:{code:d,countryName:h}}),this.navigateBack()},tagTap:function(t){wx.j("HQh");var e=t.currentTarget.dataset.countrytag;if(this.data.currentAppend=e,this.setData({toView:e}),this.data.countryIndexs){for(var n=0;n<this.data.countryIndexs.length;n++)e==this.data.countryIndexs[n].countryindex?(this.data.countryIndexs[n].isselected=1,this.logMetric({action:"click index",indexValue:e})):this.data.countryIndexs[n].isselected=0;this.setData({countryIndexs:this.data.countryIndexs})}},searchInput:function(t){wx.j("mZB");var e=this,n=t.detail.value,r=d(n);r=r&&r.toLowerCase(),this.setData({inputKeyword:n});var a=e.data.soacountrydata,o=[],i=0,s=0;if(r&&a&&a.inlandCountries&&a.inlandCountries.countryMainList){var c=a.inlandCountries.countryMainList;for(var u in c)c[u].forEach((function(t){wx.j("K77");var n=t.py,a=void 0===n?"":n,c=t.en,u=void 0===c?"":c,h=t.cn,l=void 0===h?"":h,y=t.code,g=t.country,f=t.cnAlias,w=t.score,x=e.getChinaName(y,f,l),C=x.indexOf(r)>-1;i=d(u).toLowerCase().indexOf(r)>-1,s=d(a).toLowerCase().indexOf(r)>-1,(C||i||s)&&o.push({code:y,countrycode:g,countryname:x,countryename:u,selectedCountry:0,score:w})}))}else o=[];this.onHandleSearchResult(e.sortList(o,"score",!1))},gotoSearch:function(t){wx.j("M0M"),this.logMetric({action:"go to search"}),this.data.isSearchView||this.setData({isSearchView:!0,inputKeyword:"",searchResult:[]})},searchClear:function(t){wx.j("9GM"),this.setData({inputKeyword:"",needFocus:!0}),this.onHandleSearchResult([])},searchCancel:function(t){wx.j("nfr"),this.setData({isSearchView:!1,inputKeyword:""}),this.onHandleSearchResult([]),wx.hideKeyboard()},blurHandler:function(){wx.j("hW6"),this.setData({needFocus:!1})},focusHandler:function(){wx.j("gQ7"),this.setData({needFocus:!0})},onHandleSearchResult:function(t){wx.j("R6O"),this.setData({searchResult:t})},showLoading:function(){wx.j("q8s"),e.cwx.showLoading({title:"加载中..."})},hideLoading:function(){wx.j("6ag"),e.cwx.hideLoading()},getCountryData:function(){wx.j("HA1");var s=this,c={type:r,soaUrl:n};s.logDevTrace(t({stage:a},c)),e.cwx.request({timeout:3e3,url:n,data:{expect:["CountryCode"]},success:function(n){wx.j("cTg");var r=n.data;r&&r.ResponseStatus&&"Success"==r.ResponseStatus.Ack&&r.countryInfoList&&r.countryInfoList.length>0?(s.logDevTrace(t({stage:"".concat(o," 0"),msg:"cache response, response time is ".concat(r.ResponseStatus.Timestamp)},c)),h=r,l=!1,e.cwx.setStorageSync("MYCTRIP_COUNTRY_CODE",r)):(l=!0,s.logDevTrace(t({stage:"".concat(o," ").concat(r.result.resultCode)},c)))},fail:function(e){wx.j("TUk"),s.logDevTrace(t({stage:i,msg:e.errMsg||""},c)),l=!0},complete:function(){wx.j("2ev");var t,n,r=h;l&&(r=e.cwx.getStorageSync("MYCTRIP_COUNTRY_CODE"),s.logDevTrace({msg:"use cache, response time is ".concat(null===(t=r)||void 0===t||null===(n=t.ResponseStatus)||void 0===n?void 0:n.Timestamp)}));if(r)return s.parseCountrys(r.countryInfoList),void s.createCountryList();s.hideLoading(),e.cwx.showModal({title:"提示",content:"网络异常，请稍后重试",showCancel:!1})}})},sortList:function(t,e,n){return wx.j("Xpt"),t&&e&&t instanceof Array!=!1?t.sort((function(t,r){wx.j("LhR");var a=t[e],o=r[e];return n?a-o:o-a})):t},getChinaName:function(t,e,n){return wx.j("7FP"),86===t?e:n},getHotCountries:function(t){return wx.j("G1f"),t.filter((function(t){var e=t.hot;return wx.j("KO4"),e}))||[]},parseCountrys:function(t){wx.j("G5M");var e={},n=this.getHotCountries(t);t.forEach((function(t){var n;wx.j("je8");var r=null===(n=t.py.substring(0,1))||void 0===n?void 0:n.toUpperCase();e[r]?e[r].push(t):e[r]=[t]}));var r=Object.entries(e);r.sort((function(t,e){return wx.j("d0i"),t[0].localeCompare(e[0])}));var a={inlandCountries:{hotCountries:n,countryMainList:Object.fromEntries(r)},interCountries:{hotCountries:[],countryMainList:{}}};this.setData({soacountrydata:a})},processCountryInfoForRender:function(t,e){wx.j("TXc");var n=t.code,r=t.country,a=t.cn,o=t.en,i=t.cnAlias,s=0;return this.isDefaultHighLight(t)&&(s=1),{code:n,countrycode:r,countryname:this.getChinaName(n,i,a),countryename:o,sortScore:t[e],selectedCountry:s}},createCountryList:function(){wx.j("H98");var t=this,e=[],n={},r=(t.data.soacountrydata||{}).inlandCountries,a=r.hotCountries,o=r.countryMainList;a&&(a.forEach((function(n){wx.j("XTq"),e.push(t.processCountryInfoForRender(n,"hotScore"))})),t.sortList(e,"sortScore",!1));var i=[],s={},c=[],u="";if(o)for(var d in o)u="",o[d].length>0&&(o[d].forEach((function(e){wx.j("94f"),t.isDefaultHighLight(e)&&(u=d),n=t.processCountryInfoForRender(e,"score"),s[d]?s[d].push(n):s[d]=[n]})),t.sortList(s[d],"sortScore",!1),i.push(d),u&&u.length>0?c.push({countryindex:d,isselected:1}):c.push({countryindex:d,isselected:0}));this.setData({countryIndexs:c}),this.setData({currentTabCountries:{hotCountries:e,countryMainList:s,countryTags:i}}),t.hideLoading()},compareToPy:function(t,e){wx.j("kxo");for(var n=this.getPyInitial(t.py),r=this.getPyInitial(e.py),a=n.length>r.length?n.length:r.length,o=0;o<a;o++){var i=n.charCodeAt(o)-r.charCodeAt(o);if(0!=i)return"_"==n.charAt(o)?-1:i}if(o==a)return n.length-r.length},getPyInitial:function(t){return wx.j("xGP"),"string"!=typeof t?t:t.split(" ").map((function(t){return wx.j("0p1"),t[0]})).join("")},isDefaultHighLight:function(t){if(wx.j("WBb"),!this.data.selectedCode)return!1;var e=Number(this.data.selectedCode),n=Number(t.code);return!isNaN(n)&&!isNaN(e)&&n===e&&![1,7,47,61,64,212,262,500,590,599,672].includes(e)}});
},{isPage:true,isComponent:true,currentFile:'pages/passenger/shark/countrylist/countrycodes.js'});require("pages/passenger/shark/countrylist/countrycodes.js");