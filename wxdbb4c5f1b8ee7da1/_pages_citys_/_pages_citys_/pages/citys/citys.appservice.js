$gwx1_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_0 || [];
function gz$gwx1_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cityItem'])
Z([3,'selectCity'])
Z([a,[3,'city-item scroll-view-stats '],[[2,'?:'],[[7],[3,'isLast']],[1,'last'],[1,'']]])
Z([[7],[3,'id']])
Z([[7],[3,'nm']])
Z([[2,'||'],[[7],[3,'valBid']],[1,'']])
Z([[8],'custom',[[9],[[8],'city_id',[[7],[3,'id']]],[[8],'name',[[7],[3,'nm']]]]])
Z([[2,'||'],[[7],[3,'viewBid']],[1,'']])
Z([a,[3,'width: '],[[2,'?:'],[[7],[3,'isLocation']],[1,'auto'],[1,'']]])
Z([[7],[3,'isLocation']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'hasShowNewTag']]],[[7],[3,'isHot']]],[[7],[3,'isNew']]])
Z([[7],[3,'keyword']])
Z([[7],[3,'toView']])
Z([[7],[3,'scrollTop']])
Z([3,'height: 100%'])
Z([3,'city-list city-list-inline clearfix'])
Z([[2,'==='],[[7],[3,'locationStatus']],[1,'done']])
Z([[9],[[9],[[10],[[7],[3,'locationCity']]],[[8],'isLocation',[1,true]]],[[8],'valBid',[1,'b_movie_z6n3udf3_mc']]])
Z(z[0])
Z([[2,'==='],[[7],[3,'locationStatus']],[1,'pending']])
Z([[2,'==='],[[7],[3,'locationStatus']],[1,'fail']])
Z([[6],[[7],[3,'historyCityList']],[3,'length']])
Z([[7],[3,'historyCityList']])
Z([3,'id'])
Z([[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'isHistory',[1,true]]],[[8],'valBid',[1,'b_movie_xh5fvndy_mc']]],[[8],'viewBid',[1,'b_movie_xh5fvndy_mv']]])
Z(z[0])
Z([[6],[[7],[3,'hotCityList']],[3,'length']])
Z([[7],[3,'hotCityList']])
Z(z[23])
Z([[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'isHot',[1,true]]],[[8],'hasShowNewTag',[[7],[3,'hasShowNewTag']]]],[[8],'valBid',[1,'b_movie_4mgxdw9k_mc']]])
Z(z[0])
Z([3,'letterArray.length'])
Z([3,'letterIndex'])
Z([3,'letterInfo'])
Z([[7],[3,'letterArray']])
Z([3,'letter'])
Z([3,'index'])
Z([[6],[[7],[3,'letterInfo']],[3,'list']])
Z(z[23])
Z([[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'isLast',[[2,'&&'],[[2,'=='],[[2,'+'],[[7],[3,'index']],[1,1]],[[6],[[6],[[7],[3,'letterInfo']],[3,'list']],[3,'length']]],[[2,'=='],[[2,'+'],[[7],[3,'letterIndex']],[1,1]],[[6],[[7],[3,'letterArray']],[3,'length']]]]]],[[8],'valBid',[1,'b_movie_q90fzaxm_mc']]],[[8],'viewBid',[1,'b_movie_q90fzaxm_mv']]])
Z(z[0])
Z([[7],[3,'searchArray']])
Z([[6],[[7],[3,'searchArray']],[3,'length']])
Z([3,'hideKeyboard'])
Z([3,'true'])
Z(z[14])
Z(z[36])
Z(z[41])
Z(z[23])
Z([[9],[[10],[[7],[3,'item']]],[[8],'isLast',[[2,'=='],[[6],[[7],[3,'searchArray']],[3,'length']],[[2,'+'],[[7],[3,'index']],[1,1]]]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_0=true;
var x=['./pages/citys/citys.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["cityItem"]=function(e,s,r,gg){
var z=gz$gwx1_XC_0_1()
var b=x[0]+':cityItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/citys/citys.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-id',2,'data-nm',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6,'style',7],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,9,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,10,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_0_1()
var oB=e_[x[0]].j
var xC=_v()
_(r,xC)
if(_oz(z,11,e,s,gg)){xC.wxVkey=1
}
var fE=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollY',-1,'scrollIntoView',12,'scrollTop',1,'style',2],[],e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',15,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,16,e,s,gg)){oJ.wxVkey=1
var tM=_v()
_(oJ,tM)
var eN=_oz(z,18,e,s,gg)
var bO=_gd(x[0],eN,e_,d_)
if(bO){
var oP=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[0],1,2066)
}
var lK=_v()
_(cI,lK)
if(_oz(z,19,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,20,e,s,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(fE,cI)
var cF=_v()
_(fE,cF)
if(_oz(z,21,e,s,gg)){cF.wxVkey=1
var xQ=_v()
_(cF,xQ)
var oR=function(cT,fS,hU,gg){
var cW=_v()
_(hU,cW)
var oX=_oz(z,25,cT,fS,gg)
var lY=_gd(x[0],oX,e_,d_)
if(lY){
var aZ=_1z(z,24,cT,fS,gg) || {}
var cur_globalf=gg.f
cW.wxXCkey=3
lY(aZ,aZ,cW,gg)
gg.f=cur_globalf
}
else _w(oX,x[0],1,2661)
return hU
}
xQ.wxXCkey=2
_2z(z,22,oR,e,s,gg,xQ,'item','index','id')
}
var hG=_v()
_(fE,hG)
if(_oz(z,26,e,s,gg)){hG.wxVkey=1
var t1=_v()
_(hG,t1)
var e2=function(o4,b3,x5,gg){
var f7=_v()
_(x5,f7)
var c8=_oz(z,30,o4,b3,gg)
var h9=_gd(x[0],c8,e_,d_)
if(h9){
var o0=_1z(z,29,o4,b3,gg) || {}
var cur_globalf=gg.f
f7.wxXCkey=3
h9(o0,o0,f7,gg)
gg.f=cur_globalf
}
else _w(c8,x[0],1,2992)
return x5
}
t1.wxXCkey=2
_2z(z,27,e2,e,s,gg,t1,'item','index','id')
}
var oH=_v()
_(fE,oH)
if(_oz(z,31,e,s,gg)){oH.wxVkey=1
var cAB=_v()
_(oH,cAB)
var oBB=function(aDB,lCB,tEB,gg){
var bGB=_v()
_(tEB,bGB)
var oHB=function(oJB,xIB,fKB,gg){
var hMB=_v()
_(fKB,hMB)
var oNB=_oz(z,40,oJB,xIB,gg)
var cOB=_gd(x[0],oNB,e_,d_)
if(cOB){
var oPB=_1z(z,39,oJB,xIB,gg) || {}
var cur_globalf=gg.f
hMB.wxXCkey=3
cOB(oPB,oPB,hMB,gg)
gg.f=cur_globalf
}
else _w(oNB,x[0],1,3489)
return fKB
}
bGB.wxXCkey=2
_2z(z,37,oHB,aDB,lCB,gg,bGB,'item','index','id')
return tEB
}
cAB.wxXCkey=2
_2z(z,34,oBB,e,s,gg,cAB,'letterInfo','letterIndex','letter')
}
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
_(r,fE)
var oD=_v()
_(r,oD)
if(_oz(z,41,e,s,gg)){oD.wxVkey=1
var lQB=_v()
_(oD,lQB)
if(_oz(z,42,e,s,gg)){lQB.wxVkey=1
var aRB=_mz(z,'scroll-view',['bindscroll',43,'scrollY',1,'style',2],[],e,s,gg)
var tSB=_v()
_(aRB,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_v()
_(xWB,fYB)
var cZB=_oz(z,50,oVB,bUB,gg)
var h1B=_gd(x[0],cZB,e_,d_)
if(h1B){
var o2B=_1z(z,49,oVB,bUB,gg) || {}
var cur_globalf=gg.f
fYB.wxXCkey=3
h1B(o2B,o2B,fYB,gg)
gg.f=cur_globalf
}
else _w(cZB,x[0],1,4070)
return xWB
}
tSB.wxXCkey=2
_2z(z,47,eTB,e,s,gg,tSB,'item','index','id')
_(lQB,aRB)
}
else{lQB.wxVkey=2
}
lQB.wxXCkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
xC.wxXCkey=1
oD.wxXCkey=1
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/citys/citys.wxml'] = [$gwx1_XC_0, './pages/citys/citys.wxml'];else __wxAppCode__['pages/citys/citys.wxml'] = $gwx1_XC_0( './pages/citys/citys.wxml' );
	;__wxRoute = "pages/citys/citys";__wxRouteBegin = true;__wxAppCurrentFile__="pages/citys/citys.js";define("pages/citys/citys.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../scripts/location.js"),i=require("../../models/location"),a=getApp();a.MoviePage({val_cid:"c_iqk8eiz",data:{labelMap:{location:"定位",history:"最近",hot:"热门"},locationCity:{nm:""},locationStatus:"pending",locationMap:{pending:"正在定位中…",fail:"定位失败，请点击重试"},historyCityList:[],hotCityList:[],letterArray:[],scrollTop:0,hasShowNewTag:!!a.get("city_new_tag")},onLoad:function(i){var a=this;this.options=i,this.setData(i),this.fillHistoryCityList(),i.warn&&this.toast(decodeURIComponent(i.warn)),t.getHotCitys().then((function(i){return a.setData({hotCityList:i}),t.getCitysFromCache()})).then((function(t){var i=Object.keys(t.letterMap).map((function(i){return{letter:i,list:t.letterMap[i]}}));a.setData({letterArray:i}),a.fillNavigator()})).then(wx.hideToast).catch((function(t){a.handleError(t,!0)}))},onReady:function(){a.$location.city&&a.$location.city.nm&&wx.setNavigationBarTitle({title:"当前城市-"+a.$location.city.nm})},onShow:function(){this.fillLocationCity();var t=!!a.get("city_new_tag");this.setData({hasShowNewTag:t}),t||a.set("city_new_tag",!0)},fillLocationCity:function(){var t=this;this.setData({locationStatus:"pending"}),i.fetch(!0).then((function(e){var o=e.locationCity;a.$location.city||i.changeCity(o),t.setData({locationCity:o,locationStatus:"done"})})).catch((function(i){t.setData({locationStatus:"fail"}),t.reportError(i)}))},onTapFillLocationCity:function(){var t=this;a.checkLocationAuth().then((function(){t.fillLocationCity()}))},fillHistoryCityList:function(t){t=t||a.get("historyCityList"),this.setData({historyCityList:t})},selectCity:function(t){var i=t.currentTarget.dataset;if(i.id){var e=a.pages(),o=a.$location&&a.$location.city&&a.$location.city.id,n=a.overseasCityIdList.includes(o),s=a.overseasCityIdList.includes(i.id);this.changeToCity(i),a.emit("selectCity",i),e.length<=2&&s!==n?s?wx.reLaunch({url:"/pages/overseas-homepage/movie/index"}):a.goto("/pages/movie/index"):this.data.next?wx.redirectTo({url:this.data.next}):wx.navigateBack()}},changeToCity:function(e){var o=this.options.storageKey;if(e.id){if(o)return void a.set(o,e);i.changeCity(e),a.set("city",e),a.$location&&a.$location.locationCity&&a.$location.locationCity.nm&&a.set("confirm-city",e,{expires:3600});var n=t.addCitys(e);this.fillHistoryCityList(n)}},fillNavigator:function(){var t=[];t.push({label:"location"});this.data.historyCityList.length&&t.push({label:"history"});t.push({label:"hot"}),this.data.letterArray.forEach((function(i){t.push({label:i.letter})})),this.setData({navList:t})},navTo:function(t){var i=this,a=t.currentTarget.dataset.id;a!==this.data.toView&&this.setData({cancelSticky:!0},(function(){wx.vibrateShort({type:"medium"}),i.setData({toView:a,cancelSticky:!1}),i.isTouch=!1}))},move:function(t){var i=this,a=(t.currentTarget.dataset.top,t.touches[0].clientY),e=Math.floor((a-155)/17),o=this.data.navList[e];if(o){if(o.label===this.data.toView)return;if(this.isMoving)return;this.isMoving=!0,wx.vibrateShort({type:"medium"}),this.setData({cancelSticky:!0,toView:o.label},(function(){i.isMoving=!1}))}},end:function(){this.setData({cancelSticky:!1})},getSearchCity:function(){var t=this.data,i=t.letterArray,a=void 0===i?[]:i,e=t.keyword,o=void 0===e?"":e,n=[];a.map((function(t){t.list.map((function(t){var i=o.toLowerCase();0!==t.nm.indexOf(i)&&0!==t.py.indexOf(i)||n.push(t)}))})),this.setData({searchArray:n})},getKeyword:function(t){var i=this,a=t.detail.value;this.setData({keyword:a},(function(){i.getSearchCity()}))},onInputBlur:function(){this.getSearchCity(),wx.hideKeyboard()},hideKeyboard:function(){wx.hideKeyboard()},cancel:function(){this.setData({keyword:"",searchArray:null})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/citys/citys.js'});require("pages/citys/citys.js");