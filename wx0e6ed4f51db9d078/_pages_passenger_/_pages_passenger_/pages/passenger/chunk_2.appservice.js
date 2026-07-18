$gwx10_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_2 || [];
function gz$gwx10_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isSearchView']])
Z([[2,'==='],[[7],[3,'isSearchView']],[1,false]])
Z([3,'conuntryHandlerScrollLower'])
Z([3,'travel-country-lists'])
Z([[7],[3,'toView']])
Z([3,'true'])
Z([[2,'&&'],[[6],[[7],[3,'currentTabCountries']],[3,'hotCountries']],[[2,'>'],[[6],[[6],[[7],[3,'currentTabCountries']],[3,'hotCountries']],[3,'length']],[1,0]]])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_2=true;
var x=['./pages/passenger/shark/countrylist/countrylist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_2_1()
var oR=_v()
_(r,oR)
if(_oz(z,0,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(r,fS)
if(_oz(z,1,e,s,gg)){fS.wxVkey=1
var hU=_mz(z,'scroll-view',['bindscrolltolower',2,'class',1,'scrollIntoView',2,'scrollY',3],[],e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,6,e,s,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
_(fS,hU)
var cT=_v()
_(fS,cT)
if(_oz(z,7,e,s,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/passenger/shark/countrylist/countrylist.wxml'] = [$gwx10_XC_2, './pages/passenger/shark/countrylist/countrylist.wxml'];else __wxAppCode__['pages/passenger/shark/countrylist/countrylist.wxml'] = $gwx10_XC_2( './pages/passenger/shark/countrylist/countrylist.wxml' );
	;__wxRoute = "pages/passenger/shark/countrylist/countrylist";__wxRouteBegin = true;__wxAppCurrentFile__="pages/passenger/shark/countrylist/countrylist.js";define("pages/passenger/shark/countrylist/countrylist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../cwx/cwx.js"),n=(require("../../passengerUtils.js"),null),e=null,a=null,r=0;(0,t.CPage)({pageId:"10650173102",checkPerformance:!0,data:{title:"选择国家或地区",soaCountryUrl:"/restapi/soa2/10846/GetCountryForH5.json",soacountrydata:{},currentTab:0,toView:"hot",searchValue:"",inputKeyword:"",loadDataFinish:!1,currentCountry:{countryname:"中国",countrycode:"CN"},currentTag:"",currentAppend:"",countryIndexs:[],countryTags:[],selectedCountryCode:"",isSearchView:!1,hotselected:0},onReady:function(){t.cwx.setNavigationBarTitle({title:this.title}),this.showLoading(),this.getCountryData()},onLoad:function(t){this.title=t.data.title||this.data.title;var n=t.data.selectedCountryCode?t.data.selectedCountryCode:this.data.currentCountry.countryname,e={countryname:n,countrycode:t.data.selectedCountryName?t.data.selectedCountryName:this.data.currentCountry.countrycode};this.setData({loadDataFinish:!1,selectedCountryCode:n}),this.setData({currentCountry:e})},countryTap:function(t){wx.j("uBH");var n=t.currentTarget.dataset.countrycode;if(this.data.currentCountry.countrycode===n){var e=this.data.currentCountry;return this.invokeCallback(e),void this.navigateBack()}var a,r=t.currentTarget.dataset.section,i=t.currentTarget.dataset.row;a="hotCountries"==r?this.data.currentTabCountries.hotCountries[i]:"search"==r?this.data.searchResult[i]:this.data.currentTabCountries.countryMainList[r][i],this.invokeCallback(a),this.navigateBack()},tagTap:function(t){wx.j("9In");var n=t.currentTarget.dataset.countrytag;this.data.currentAppend=n;var e=this.appendNextSection(this.data.currentAppend);if(e&&this.setData({currentAppend:this.data.currentAppend,currentTabCountries:e}),this.setData({toView:n}),this.data.countryIndexs){for(var a=0;a<this.data.countryIndexs.length;a++)n==this.data.countryIndexs[a].countryindex?this.data.countryIndexs[a].isselected=1:this.data.countryIndexs[a].isselected=0;this.setData({countryIndexs:this.data.countryIndexs})}},searchInput:function(t){wx.j("fOB");var n=t.detail.value;this.setData({inputKeyword:n});var e=this.data.soacountrydata,a={},r=[],i=0,o=0;if(e&&e.inlandCountries&&e.inlandCountries.countryMainList){var s=e.inlandCountries.countryMainList;for(var u in s)s[u].forEach((function(t){wx.j("if7");var e=t.ename?t.ename.toLowerCase():"";i=t.name?t.name.indexOf(n):-1,o=e?e.indexOf(n.toLowerCase()):-1,-1==i&&-1==o||(a={countrycode:t.scode,countryname:t.name,countryename:t.ename,selectedCountry:1},r.push(a))}))}this.onHandleSearchResult(r)},gotoSearch:function(t){wx.j("3um"),this.data.isSearchView||this.setData({isSearchView:!0})},searchClear:function(t){wx.j("9Rd"),this.setData({inputKeyword:""}),this.onHandleSearchResult([])},searchCancel:function(t){wx.j("d20"),this.setData({isSearchView:!1,inputKeyword:""}),this.onHandleSearchResult([]),wx.hideKeyboard()},onHandleSearchResult:function(t){wx.j("f3h"),this.setData({searchResult:t})},appendNextSection:function(n){wx.j("1QR");var e=this.data.currentTabCountries;e||((e=t.cwx.util.copy(a)).countryMainList={},e.countryTags=[]);var i=a.countryTags.indexOf(n);if(-1==i||e.countryMainList[n]||-1!=e.countryTags.indexOf(n))return null;for(var o=a.countryTags,s=0;s<o.length;s++)if(s<=i){var u=o[s];if(!e.countryMainList[u]&&-1==e.countryTags.indexOf(u)){var c=a.countryMainList[u];r+=c.length,e.countryMainList[u]=c,e.countryTags.push(u)}}return i<a.countryTags.length-1&&(this.data.currentAppend=a.countryTags[i+1]),e},conuntryHandlerScrollLower:function(t){wx.j("Oy1");var n=this.appendNextSection(this.data.currentAppend);n&&this.setData({currentTabCountries:n})},showLoading:function(){if(wx.j("REA"),!this.data.loadDataFinish){var n=this;t.cwx.showToast({title:"加载中..",icon:"loading",duration:1e4,complete:function(){wx.j("l2z"),n.showLoading()}})}},getCountryData:function(){wx.j("buk");var n=this;t.cwx.request({url:n.data.soaCountryUrl,data:{},success:function(t){wx.j("MOo");var e=t.data;e&&e.result&&0===e.result.resultCode&&"Success"==e.ResponseStatus.Ack&&(n.parseCountrys(e.countryInfoListByFirstLetter,e.countryInfoListHot),n.createCountryList(),n.hideLoading())},fail:function(t){wx.j("euF"),n.hideLoading()}})},hideLoading:function(){wx.j("0hS"),t.cwx.hideToast()},parseCountrys:function(t,n){wx.j("OIo");var e={};t.sort(this.compareToInitial.bind(this)).forEach((function(t,n){wx.j("vNv");var a=t.initial.substr(0,1).toUpperCase();e[a]?e[a].push(t):e[a]=[t]}));var a={inlandCountries:{hotCountries:n,countryMainList:e},interCountries:{hotCountries:[],countryMainList:{}}};this.setData({soacountrydata:a})},createCountryList:function(){wx.j("Ntq");var t=this,i=t.data.soacountrydata,o=[],s={},u=0;i&&i.inlandCountries&&i.inlandCountries.hotCountries&&i.inlandCountries.hotCountries.forEach((function(n,e){wx.j("RLc"),t.isDefaultHighLight(n)?(s={countrycode:n.scode,countryname:n.name,countryename:n.ename,selectedCountry:1},u=1):s={countrycode:n.scode,countryname:n.name,countryename:n.ename,selectedCountry:0},o.push(s)})),this.setData({hotselected:u});var c=[],d={},h=[],l="",y=0;if(i&&i.inlandCountries&&i.inlandCountries.countryMainList)for(var C in i.inlandCountries.countryMainList)l="",i.inlandCountries.countryMainList[C].length>0&&(i.inlandCountries.countryMainList[C].forEach((function(n,e){wx.j("L4Q"),t.isDefaultHighLight(n)?(l=C,y=1):y=0,s={countrycode:n.scode,countryname:n.name,countryename:n.ename,selectedCountry:y},d[C]?d[C].push(s):d[C]=[s]})),c.push(C),l&&l.length>0?h.push({countryindex:C,isselected:1}):h.push({countryindex:C,isselected:0}));this.setData({countryIndexs:h});var f={inlandCountries:{hotCountries:o,countryMainList:d},interCountries:{hotCountries:[],countryMainList:{}}};r=0,(n=f.inlandCountries).countryTags=c,(e=f.interCountries).countryTags=[],a=n,this.data.currentAppend=c&&c.length&&c[0];var g=null;do{g=this.appendNextSection(this.data.currentAppend)}while(r<30&&null!=g);this.data.loadDataFinish=!0,g&&this.setData({currentAppend:this.data.currentAppend,loadDataFinish:this.data.loadDataFinish,currentTabCountries:g,showInter:0!=e.countryTags.length,countryTags:a.countryTags}),wx.hideToast()},compareToInitial:function(t,n){wx.j("7p5");for(var e=this.getPyInitial(t.initial),a=this.getPyInitial(n.initial),r=e.length>a.length?e.length:a.length,i=0;i<r;i++){var o=e.charCodeAt(i)-a.charCodeAt(i);if(0!=o)return"_"==e.charAt(i)?-1:o}if(i==r)return e.length-a.length},getPyInitial:function(t){return wx.j("azD"),"string"!=typeof t?t:t.split(" ").map((function(t){return wx.j("WEs"),t[0]})).join("")},isDefaultHighLight:function(t){if(wx.j("V7r"),!this.data.selectedCountryCode)return!1;var n=this.data.selectedCountryCode;return!(n&&n.length>0&&t.scode!=n)}});
},{isPage:true,isComponent:true,currentFile:'pages/passenger/shark/countrylist/countrylist.js'});require("pages/passenger/shark/countrylist/countrylist.js");