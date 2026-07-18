$gwx47_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_29 || [];
function gz$gwx47_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'city-index'])
Z([3,'btnList'])
Z([[2,'!=='],[[6],[[7],[3,'btnList']],[3,'length']],[1,0]])
Z([[7],[3,'history']])
Z([3,'deleteBtnList'])
Z([3,'delete-icon'])
Z([3,'https://img.meituan.net/kangaroox/4b8b3f895f522849cc09935eb23479a5165.png?t\x3d1544072562759'])
Z([3,'handlerScroll'])
Z([1,true])
Z(z[8])
Z([3,'cityScrollView'])
Z([[7],[3,'scrollTop']])
Z([3,'height:100%'])
Z([[9],[[9],[[8],'title',[1,'常用城市']],[[8],'history',[1,true]]],[[8],'btnList',[[7],[3,'historyCities']]]])
Z(z[1])
Z([[9],[[9],[[8],'title',[1,'热门城市']],[[8],'btnList',[[7],[3,'hotCityList']]]],[[8],'locCityName',[[7],[3,'locCityName']]]])
Z(z[1])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_29=true;
var x=['./waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/city-index/index.wxml'];d_[x[0]]={}
d_[x[0]]["btnList"]=function(e,s,r,gg){
var z=gz$gwx47_XC_29_1()
var b=x[0]+':btnList'
r.wxVkey=b
gg.f=$gdc(f_["./waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/city-index/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,2,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,3,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'image',['bind:tap',4,'class',1,'src',2],[],e,s,gg)
_(xC,oD)
}
xC.wxXCkey=1
xC.wxXCkey=3
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_29_1()
var bIU=_n('view')
_rz(z,bIU,'class',0,e,s,gg)
var oJU=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',7,'enablePassive',1,'enhanced',2,'id',3,'scrollTop',4,'style',5],[],e,s,gg)
var xKU=_v()
_(oJU,xKU)
var oLU=_oz(z,14,e,s,gg)
var fMU=_gd(x[0],oLU,e_,d_)
if(fMU){
var cNU=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
xKU.wxXCkey=3
fMU(cNU,cNU,xKU,gg)
gg.f=cur_globalf
}
else _w(oLU,x[0],1,936)
var hOU=_v()
_(oJU,hOU)
var oPU=_oz(z,16,e,s,gg)
var cQU=_gd(x[0],oPU,e_,d_)
if(cQU){
var oRU=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
hOU.wxXCkey=3
cQU(oRU,oRU,hOU,gg)
gg.f=cur_globalf
}
else _w(oPU,x[0],1,1034)
var lSU=_n('slot')
_(oJU,lSU)
_(bIU,oJU)
_(r,bIU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/city-index/index.wxml'] = [$gwx47_XC_29, './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/city-index/index.wxml'];else __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/city-index/index.wxml'] = $gwx47_XC_29( './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/city-index/index.wxml' );
	;__wxRoute = "waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/city-index/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/city-index/index.js";define("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/city-index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("phf",{privacyMode:!0});function e(t,e){var i;return function(){for(var a=arguments.length,n=new Array(a),s=0;s<a;s++)n[s]=arguments[s];var h=this;i||(i=setTimeout((function(){t.apply(h,n),i=null}),e))}}var i=!1;Component({properties:{itemH:{type:Number,value:18},historyCities:{type:Object,value:{}},hotCityList:{type:Object,value:{}},locCityName:{type:String,value:""},sideBarHeight:{type:Number,value:480},sideBarTop:{type:Number,value:160},searchLetter:{type:Object,value:{}},cityListHeight:{type:Object,value:{}},sinMargin:{type:Number,value:0}},relations:{"../city-index-item/index":{type:"child"}},data:{scrollTop:0,indexListHeight:[],timer:null,currentName:"",isTouches:!1,tipTop:0,cityIndexContainerTop:100,cityItemHeight:48},lifetimes:{attached:function(){var t=this;try{setTimeout((function(){t.createSelectorQuery().in(t).select("#cityScrollView").boundingClientRect((function(e){t.setData({cityIndexContainerTop:e.top})})).exec()}),0)}catch(t){}},ready:function(){setTimeout((function(){t.hideLoading()}),3e3)}},methods:{updateIndexList:function(e){if(this.data.indexListHeight.length===this.data.searchLetter.length&&this.setData({indexListHeight:[]}),this.data.indexListHeight.length){var i=this.data.indexListHeight.slice(-1)[0]||[];i.top&&i.height&&e.top>=i.top+i.height-4*this.data.cityItemHeight?this.data.indexListHeight.push(e):this.data.indexListHeight.push(this.data.cityListHeight[this.data.indexListHeight.length])}else this.data.indexListHeight.push(e);this.data.indexListHeight.length===this.data.searchLetter.length&&this.setData({indexListHeight:this.data.indexListHeight},(function(){t.hideLoading()}))},scrollFun:e((function(t){var e=this,i=t.detail.scrollTop+this.data.cityIndexContainerTop,a=this.data.indexListHeight.length;(this.data.indexListHeight[a-1]&&this.data.indexListHeight[a-1].top?this.data.indexListHeight:this.data.cityListHeight).forEach((function(t){var a=t.top-4*e.data.cityItemHeight,n=t.top+t.height-4*e.data.cityItemHeight;i<n&&i>=a&&e.setData({currentName:t.currentName})}))}),50),handlerScroll:function(t){i||this.scrollFun(t)},handlerTouchStart:function(t){if(this.data.indexListHeight.length===this.data.searchLetter.length){i=!0;try{this.createSelectorQuery().in(this).select("#cityScrollView").node((function(t){t.node.scrollEnabled=!1})).exec()}catch(t){}var e=this.data,a=(t.touches[0]||{}).pageY-e.sideBarTop,n=Math.floor(a/e.itemH);n>=e.searchLetter.length?n=e.searchLetter.length-1:n<=0&&(n=0);var s=e.searchLetter[n].tipHeight,h=e.indexListHeight[n]&&e.indexListHeight[n].top?e.indexListHeight[n].top-e.cityIndexContainerTop+1:e.cityListHeight[n].top-e.cityIndexContainerTop+1,r=e.searchLetter[n].name;this.setData({tipTop:s,scrollTop:h,currentName:r,isTouches:!0})}},handlerTouchMove:e((function(t){if(this.data.indexListHeight.length===this.data.searchLetter.length){i=!0;var e=this.data,a=(t.touches[0]||{}).pageY-e.sideBarTop,n=Math.floor(a/e.itemH);n>=e.searchLetter.length?n=e.searchLetter.length-1:n<=0&&(n=0);var s=e.searchLetter[n].tipHeight,h=e.indexListHeight[n]&&e.indexListHeight[n].top?e.indexListHeight[n].top-e.cityIndexContainerTop:e.cityListHeight[n].top-e.cityIndexContainerTop,r=e.searchLetter[n].name;e.searchLetter[n].name!==this.data.currentName&&(this.data.isTouches?this.setData({tipTop:s,scrollTop:h,currentName:r}):this.setData({tipTop:s,scrollTop:h,currentName:r,isTouches:!0}))}}),20),handlerTouchEnd:function(){var t=this;try{this.createSelectorQuery().in(this).select("#cityScrollView").node((function(t){t.node.scrollEnabled=!0})).exec()}catch(t){}this.setMoveLock(this,this.data.currentName),setTimeout((function(){t.setData({isTouches:!1})}),500)},setMoveLock:function(t){t.timer&&clearTimeout(t.timer),t.timer=setTimeout((function(){i=!1}),200)},onTapSelectCity:function(t){this.triggerEvent("onTapSelectCityTrigger",t)},deleteBtnList:function(){var t=this;try{var e=this.createSelectorQuery();e.select(".btnList-container.history").boundingClientRect((function(e){var i=(e||{}).bottom;if(i){for(var a=i-t.data.cityIndexContainerTop,n=0;n<t.data.cityListHeight.length;n++)t.data.cityListHeight[n].top=t.data.cityListHeight[n].top-a;t.setData({cityListHeight:t.data.cityListHeight})}})),e.exec()}catch(t){}this.triggerEvent("deleteBtnList")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/city-index/index.js'});require("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/city-index/index.js");