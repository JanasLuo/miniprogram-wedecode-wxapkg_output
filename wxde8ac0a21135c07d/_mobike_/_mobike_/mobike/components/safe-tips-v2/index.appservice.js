$gwx36_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_34 || [];
function gz$gwx36_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'onChange'])
Z(z[0])
Z([3,'s-t-swiper'])
Z([1,500])
Z([1,5000])
Z([a,[3,'background-color:'],[[7],[3,'bgColor']]])
Z(z[0])
Z([[7],[3,'carouselData']])
Z([3,'index'])
Z([3,'handleClickTap'])
Z([3,'preventTouchMove'])
Z([3,'swiper-item-content'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'safe-tip-icon'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'item']],[3,'icon']])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_34=true;
var x=['./mobike/components/safe-tips-v2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_34_1()
var cOAB=_mz(z,'swiper',['autoplay',0,'bindchange',1,'circular',1,'class',2,'duration',3,'interval',4,'style',5,'vertical',6],[],e,s,gg)
var oPAB=_v()
_(cOAB,oPAB)
var lQAB=function(tSAB,aRAB,eTAB,gg){
var oVAB=_mz(z,'view',['bind:tap',10,'catchtouchmove',1,'class',2,'data-index',3,'data-item',4],[],tSAB,aRAB,gg)
var xWAB=_mz(z,'image',['class',15,'mode',1,'src',2],[],tSAB,aRAB,gg)
_(oVAB,xWAB)
_(eTAB,oVAB)
return eTAB
}
oPAB.wxXCkey=4
_2z(z,8,lQAB,e,s,gg,oPAB,'item','index','index')
_(r,cOAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobike/components/safe-tips-v2/index.wxml'] = [$gwx36_XC_34, './mobike/components/safe-tips-v2/index.wxml'];else __wxAppCode__['mobike/components/safe-tips-v2/index.wxml'] = $gwx36_XC_34( './mobike/components/safe-tips-v2/index.wxml' );
	;__wxRoute = "mobike/components/safe-tips-v2/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobike/components/safe-tips-v2/index.js";define("mobike/components/safe-tips-v2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../utils/main"),a=(e=require("../../store/view/main"))&&e.__esModule?e:{default:e},i=require("../../consts/const");require("../../app"),(0,t.MComponent)({options:{multipleSlots:!0},data:{showPopup:!1,carouselData:[],bgColor:""},reportedFeeData:[],properties:{safeCenter:{type:Array,value:[],observer:function(e){var i,r,o,s,n,l,p;e&&this.isArray(e)&&e.length>0&&(r=e.map((function(e){var a;return a=(0,t.richTextParser)('<div class="swiper-item-text">'.concat(e.msg||""," </div>\n                 ").replace(/'/g,'"')||""),Object.assign({},e,{msg:a})})),n=void 0===(s=(o=null!==(i=r[0])&&void 0!==i?i:{}).bgColor)?"#ffffff":s,p=void 0===(l=o.alpha)?.72:l,this.reportedFeeData=[],this.lxReport("mv",r[0],0),this.setData({carouselData:r,bgColor:this.hexToRgba(n,p)},(function(){t.lx.moduleView("b_mobaidanche_safety_tips_mv",{biz_type:"SPOCK",title:r[0].msg,index:0,version:"NEW_V3"},{cid:a.default.pageCid})})))}}},methods:{onChange:function(e){var t,a,i,r=null!==(t=e.detail.current)&&void 0!==t?t:0,o=null!==(a=this.data.carouselData[r])&&void 0!==a?a:{},s=o.bgColor,n=void 0===s?"#ffffff":s,l=o.alpha,p=void 0===l?.72:l;this.lxReport("mv",this.data.carouselData[r],r),i=this.hexToRgba(n,p),this.setData({bgColor:i})},isArray:function(e){return Array.isArray?Array.isArray(e):"[object Array]"===Object.prototype.toString.call(e)},hexToRgba:function(e){var t,a,i,r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:.72,o="rgba(255, 255, 255, 0.72)",s="number"==typeof r&&r>=0&&r<=1,n=/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/,l="string"==typeof e&&n.test(e);return s&&l&&e&&l?(e.startsWith("#")&&(e=e.slice(1)),3===e.length&&(e=e.split("").map((function(e){return e+e})).join("")),t=parseInt(e.slice(0,2),16),a=parseInt(e.slice(2,4),16),i=parseInt(e.slice(4,6),16),isNaN(t)||isNaN(a)||isNaN(i)?o:"rgba(".concat(t,",").concat(a,",").concat(i,",").concat(r,")")):o},handleClickTap:function(e){var i=e.currentTarget.dataset||{},r=i.index,o=i.item,s=o||{},n=s.link,l=s.msg,p=s.businessType,c=s.popup,u=s.extra;if(this.lxReport("mc",o),t.is.empty(n))t.is.empty(c)||1!==p||(t.is.empty(c.extra)&&(c.extra=u),this.triggerEvent("showAdjustPopup",{popupData:c,showPopup:!0}));else{if(t.lx.moduleClick("b_mobaidanche_safety_tips_click_mc",{biz_type:"SPOCK",title:l,index:r,version:"NEW_V3"},{cid:a.default.pageCid}),!(0,t.isLogin)())return!1;n&&(0,t.superNavigate)(n)}},lxReport:function(e,r,o){var s,n,l,p,c,u,d,m,g,h;"mv"===e&&this.reportedFeeData.includes(o)||(n=(s=r||{}).businessType,p=void 0===(l=s.extra)?{}:l,c="mv"===e?"b_mobaidanche_j9bjs5so_mv":"b_mobaidanche_8m1e8g13_mc",1===Number(n)&&(this.reportedFeeData.push(o),u=p.subBizType,d=p.regionId,m=p.planStyle,g=p.strategyId,h=i.MARKETING_TO_MOBIKE_BIZ_TYPE_MAP[u],t.lx["mv"===e?"moduleView":"moduleClick"](c,{biz_type:i.BIZ_TICKER_NAME[h],region_id:d,plan_style:m,strategy_id:g},{cid:a.default.getPageCidNew(h)})))},preventTouchMove:function(){return!1}}},Component);
},{isPage:false,isComponent:true,currentFile:'mobike/components/safe-tips-v2/index.js'});require("mobike/components/safe-tips-v2/index.js");