$gwx36_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_13 || [];
function gz$gwx36_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'tabItems']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_13=true;
var x=['./pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_13_1()
var hIF=_v()
_(r,hIF)
if(_oz(z,0,e,s,gg)){hIF.wxVkey=1
}
hIF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.wxml'] = [$gwx36_XC_13, './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.wxml'];else __wxAppCode__['pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.wxml'] = $gwx36_XC_13( './pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.wxml' );
	;__wxRoute = "pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.js";define("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){require("../../../../../scripts/utils");let t=getApp();t.MovieComponent({properties:{compData:{type:Object,observer(t){this.setData({compData:t})}},compProps:{type:Object,observer(t){this.setData({compProps:t})}},compStyle:{type:String,observer(t){this.setData({style:t})}},compId:{type:String,observer(t){this.setData({compId:t})}},dataForobj:{type:Object,observer(t){this.setData({dataForobj:t})}}},data:{tabStyle:"",checkedStyle:"",containerStyle:"",containerHeight:""},methods:{changeChecked(e){if(this.lock)return;let o;const{compData:a}=this.data,c=t.get("VISUALCUSTOMCOMPMAP");if("string"==typeof e)o=e;else{this.lock=!0;const{tab:t}=e.target.dataset,{anchor:a}=t;o=a}this.anchorList.includes(o)&&this.setData({checkedItemAnchor:o,toView:`${this.data.compId}-${o}`}),"changeTab"===a.relatedType&&a.relatedCompId?(this.lock=!1,o&&t.emit("VISUALSWITCHTABDATA",{tabSwitchAnchor:o,relatedType:a.relatedType,relatedCompId:a.relatedCompId})):"string"!=typeof e&&wx.pageScrollTo({scrollTop:c[o]-this.scrollOffsetTop,duration:300,complete:()=>{setTimeout(()=>{this.lock=!1},100)}})}},lifetimes:{attached(){let t="";const{compData:e,compProps:o,tabItems:a}=this.data;if(e.checkedBackgroundColor||e.tabCheckedFontColor){const t=`background-color: ${e.checkedBackgroundColor} !important; color: ${e.tabCheckedFontColor};`;this.setData({checkedStyle:t})}"multipleRow"==e.arrangeType&&e.tabItems.length>4&&(t=84*Math.ceil((a||e.tabItems).length/5)),this.setData({tabStyle:";color: "+e.tabFontColor,containerHeight:t?`;height:${t}rpx`:"",containerStyle:";background-color: "+e.tabBackgroundColor})},ready(){const{compData:e,tabItems:o}=this.data,a=wx.createSelectorQuery().in(this),c=()=>{setTimeout(e=>{a.select(".custom-showdeal-tab-container").boundingClientRect(o=>{"number"!=typeof e&&(e=0),o&&(this.compTop=e+o.top,this.compHeight||(this.compHeight=o.height,this.scrollOffsetTop=t.stickyTop+this.compHeight+t.rpx2px(20)))}).exec()},300,this.scrollTop)};c(),t.on("VISUALSTICKYTOPCHANGE",(e,o)=>{this.scrollTop=o,this.needScrollTop=e;(()=>{const e=this.needScrollTop>this.compTop;this.setData({isFix:e,customStyle:e?`top:${t.stickyTop}px`:""})})()}),t.on("VISUALHEIGHTCHANGE",()=>{c()}),"changeTab"===e.relatedType&&e.relatedCompId?setTimeout(()=>{t.emit("VISUALSWITCHTABDATA",{relatedType:e.relatedType,relatedCompId:e.relatedCompId,tabSwitchAnchor:(e.tabItems[0]||{}).anchor})},100):t.on("VISUALPAGEREACHBOTTOM",t=>{if(!this.lock&&t){const t=this.anchorList[this.anchorList.length-1];this.changeChecked(t)}}),t.on("VISUALHIDEFLOOR",t=>{const{checkedItemAnchor:a=""}=this.data;let c="",s=(o||e.tabItems||[]).filter(e=>!t.includes(e.anchor));if("anchorTab"===e.relatedType&&s.length<3&&(s=[]),"multipleRow"==e.arrangeType&&s.length>4&&(c=84*Math.ceil(s.length/5)),this.anchorList=s.map(t=>t.anchor),"changeTab"===e.relatedType&&e.relatedCompId&&!a&&this.anchorList.length){const t=this.anchorList[0];this.changeChecked(t)}this.setData({tabItems:s,containerHeight:c?`;height: ${c}rpx`:""})}),setTimeout(()=>{t.on("VISUALAUTOLIGHT",t=>{this.changeChecked(t)})},500),this.anchorList=e.tabItems.map(t=>t.anchor)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.js'});require("pages/visual/wxapp-module/wxapp-module-wx-custom-showdeal/Tab/index.js");