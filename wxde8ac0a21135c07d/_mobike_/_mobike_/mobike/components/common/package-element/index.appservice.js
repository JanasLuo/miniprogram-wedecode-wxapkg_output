$gwx36_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_12 || [];
function gz$gwx36_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'card-item '],[[7],[3,'uiPosition']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'curCard']],[3,'goodsType']],[1,2]],[1,'package'],[1,'card']],[3,' '],[[2,'?:'],[[7],[3,'isConfirmDialog']],[1,'confirm-dialog'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isRecommend']],[1,'recommend'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'noSkin']],[1,'no-skin'],[1,'']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isRecommend']]],[[2,'==='],[[6],[[7],[3,'curCard']],[3,'goodsType']],[1,1]]],[[2,'!'],[[7],[3,'isConfirmDialog']]]],[[6],[[7],[3,'curCard']],[3,'leftTopTag']]])
Z([3,'card-left'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'curCard']],[3,'goodsType']],[1,2]],[[6],[[7],[3,'curCard']],[3,'couponPackageInfos']]])
Z([a,[3,'package-box '],[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'curCard']],[3,'couponPackageInfos']],[3,'length']],[1,2]],[1,'more'],[1,'']]])
Z([[6],[[7],[3,'curCard']],[3,'couponPackageInfos']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'index']],[1,2]])
Z([[6],[[7],[3,'curCard']],[3,'couponPackageDesc']])
Z([3,'card-detail'])
Z([[6],[[7],[3,'curCard']],[3,'commonRichRules']])
Z([a,[3,'rules '],[[2,'?:'],[[7],[3,'isConfirmDialog']],[1,'confirm'],[1,'']]])
Z([3,'idx'])
Z([3,'rule'])
Z(z[10])
Z(z[12])
Z([[2,'<'],[[7],[3,'idx']],[[2,'-'],[[6],[[6],[[7],[3,'curCard']],[3,'commonRichRules']],[3,'length']],[1,1]]])
Z([[2,'!'],[[7],[3,'isConfirmDialog']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'curCard']],[3,'goodsType']],[1,1]],[[7],[3,'isRecommend']]])
Z([3,'marketing-tab-box'])
Z([[6],[[7],[3,'curCard']],[3,'marketingTag2']])
Z([[8],'marketingTag',[[6],[[7],[3,'curCard']],[3,'marketingTag2']]])
Z([3,'marketing_tag'])
Z([[6],[[7],[3,'curCard']],[3,'marketingTag1']])
Z([[8],'marketingTag',[[6],[[7],[3,'curCard']],[3,'marketingTag1']]])
Z(z[22])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'curCard']],[3,'goodsType']],[1,1]],[[2,'!'],[[7],[3,'isRecommend']]]],[[6],[[6],[[7],[3,'curCard']],[3,'cardTagsArr']],[3,'length']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'curCard']],[3,'goodsType']],[1,2]],[[6],[[7],[3,'curCard']],[3,'discountTag']]])
Z([3,'card-right'])
Z([[6],[[7],[3,'curCard']],[3,'salePrice']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isConfirmDialog']]],[[2,'!=='],[[7],[3,'uiPosition']],[1,'orderUnpaid']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'uiPosition']],[1,'orderUnpaid']],[[2,'!'],[[7],[3,'isConfirmDialog']]]])
Z(z[17])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_12=true;
var x=['./mobike/components/common/package-element/index.wxml','marketing_tag.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_12_1()
var hSJ=e_[x[0]].i
_ai(hSJ,x[1],e_,x[0],1,1)
var oTJ=_n('view')
_rz(z,oTJ,'class',0,e,s,gg)
var cUJ=_v()
_(oTJ,cUJ)
if(_oz(z,1,e,s,gg)){cUJ.wxVkey=1
}
var aXJ=_n('view')
_rz(z,aXJ,'class',2,e,s,gg)
var tYJ=_v()
_(aXJ,tYJ)
if(_oz(z,3,e,s,gg)){tYJ.wxVkey=1
var eZJ=_n('view')
_rz(z,eZJ,'class',4,e,s,gg)
var o2J=_v()
_(eZJ,o2J)
var x3J=function(f5J,o4J,c6J,gg){
var o8J=_v()
_(c6J,o8J)
if(_oz(z,7,f5J,o4J,gg)){o8J.wxVkey=1
}
o8J.wxXCkey=1
return c6J
}
o2J.wxXCkey=2
_2z(z,5,x3J,e,s,gg,o2J,'item','index','index')
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,8,e,s,gg)){b1J.wxVkey=1
}
b1J.wxXCkey=1
_(tYJ,eZJ)
}
var c9J=_n('view')
_rz(z,c9J,'class',9,e,s,gg)
var o0J=_v()
_(c9J,o0J)
if(_oz(z,10,e,s,gg)){o0J.wxVkey=1
var aBK=_n('view')
_rz(z,aBK,'class',11,e,s,gg)
var eDK=_v()
_(aBK,eDK)
var bEK=function(xGK,oFK,oHK,gg){
var cJK=_v()
_(oHK,cJK)
if(_oz(z,16,xGK,oFK,gg)){cJK.wxVkey=1
}
cJK.wxXCkey=1
return oHK
}
eDK.wxXCkey=2
_2z(z,14,bEK,e,s,gg,eDK,'rule','idx','idx')
var tCK=_v()
_(aBK,tCK)
if(_oz(z,17,e,s,gg)){tCK.wxVkey=1
}
tCK.wxXCkey=1
_(o0J,aBK)
}
var lAK=_v()
_(c9J,lAK)
if(_oz(z,18,e,s,gg)){lAK.wxVkey=1
var hKK=_n('view')
_rz(z,hKK,'class',19,e,s,gg)
var oLK=_v()
_(hKK,oLK)
if(_oz(z,20,e,s,gg)){oLK.wxVkey=1
var oNK=_v()
_(oLK,oNK)
var lOK=_oz(z,22,e,s,gg)
var aPK=_gd(x[0],lOK,e_,d_)
if(aPK){
var tQK=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
oNK.wxXCkey=3
aPK(tQK,tQK,oNK,gg)
gg.f=cur_globalf
}
else _w(lOK,x[0],1,1921)
}
var cMK=_v()
_(hKK,cMK)
if(_oz(z,23,e,s,gg)){cMK.wxVkey=1
var eRK=_v()
_(cMK,eRK)
var bSK=_oz(z,25,e,s,gg)
var oTK=_gd(x[0],bSK,e_,d_)
if(oTK){
var xUK=_1z(z,24,e,s,gg) || {}
var cur_globalf=gg.f
eRK.wxXCkey=3
oTK(xUK,xUK,eRK,gg)
gg.f=cur_globalf
}
else _w(bSK,x[0],1,2072)
}
oLK.wxXCkey=1
cMK.wxXCkey=1
_(lAK,hKK)
}
else if(_oz(z,26,e,s,gg)){lAK.wxVkey=2
}
else if(_oz(z,27,e,s,gg)){lAK.wxVkey=3
}
o0J.wxXCkey=1
lAK.wxXCkey=1
_(aXJ,c9J)
tYJ.wxXCkey=1
_(oTJ,aXJ)
var oVK=_n('view')
_rz(z,oVK,'class',28,e,s,gg)
var fWK=_v()
_(oVK,fWK)
if(_oz(z,29,e,s,gg)){fWK.wxVkey=1
}
var cXK=_v()
_(oVK,cXK)
if(_oz(z,30,e,s,gg)){cXK.wxVkey=1
}
fWK.wxXCkey=1
cXK.wxXCkey=1
_(oTJ,oVK)
var oVJ=_v()
_(oTJ,oVJ)
if(_oz(z,31,e,s,gg)){oVJ.wxVkey=1
}
var lWJ=_v()
_(oTJ,lWJ)
if(_oz(z,32,e,s,gg)){lWJ.wxVkey=1
}
cUJ.wxXCkey=1
oVJ.wxXCkey=1
lWJ.wxXCkey=1
_(r,oTJ)
hSJ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobike/components/common/package-element/index.wxml'] = [$gwx36_XC_12, './mobike/components/common/package-element/index.wxml'];else __wxAppCode__['mobike/components/common/package-element/index.wxml'] = $gwx36_XC_12( './mobike/components/common/package-element/index.wxml' );
	;__wxRoute = "mobike/components/common/package-element/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobike/components/common/package-element/index.js";define("mobike/components/common/package-element/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,a=require("../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").getApp,n=require("../../../utils/main");require("../../../app"),t=a(),(0,n.MComponent)({options:{multipleSlots:!0},data:{curCard:{},isAlipay:!1,isAndroid:null==t||null===(e=t.globalData)||void 0===e?void 0:e.isAndroid,isRecommend:!1,radioImgList:["https://p0.meituan.net/travelcube/259a1d6f26c9426df4c1c44d4b3c162b532.png","https://p1.meituan.net/travelcube/a3f92bc101966098ee2ca28711f5f31b515.png"]},properties:{card:{type:Object,value:{},observer:function(e){if(e){var t=this.cardInfoHandle((0,n.deepClone)(e||{}),this.properties.index);this.setData({curCard:t})}}},index:{type:Number,value:0},cardSelected:{type:Boolean,value:!1},couponTimeCountDown:{type:Object,value:{}},noSkin:{type:Boolean,value:!1},isConfirmDialog:{type:Boolean,value:!1},uiPosition:{type:String,value:"cardSale",observer:function(e){this.setData({isRecommend:"cardSale"!==e})}}},attached:function(){},methods:{packageTap:(0,n.throttle)((function(e){var t=(e.currentTarget.dataset||{}).type,a=void 0===t?"left":t;this.triggerEvent("packageTap",{card:this.properties.card,index:this.properties.index,type:a})}),1e3),cardInfoHandle:function(e,t){var a,i,o,r,c,g,l,s;return null!==(a=e.marketingTag1)&&void 0!==a&&a.startBgColor&&null!==(i=e.marketingTag1)&&void 0!==i&&i.endBgColor&&(e.marketingTag1.bgColor="linear-gradient(90deg, ".concat(e.marketingTag1.startBgColor," 0%, ").concat(e.marketingTag1.endBgColor," 100%);")),null!==(o=e.marketingTag1)&&void 0!==o&&o.content&&"string"==typeof e.marketingTag1.content&&(e.marketingTag1.content=(0,n.richTextParser)(e.marketingTag1.content.replace(/'/g,'"'))||""),null!==(r=e.marketingTag2)&&void 0!==r&&r.startBgColor&&null!==(c=e.marketingTag2)&&void 0!==c&&c.endBgColor&&(e.marketingTag2.bgColor="linear-gradient(90deg, ".concat(e.marketingTag2.startBgColor," 0%, ").concat(e.marketingTag2.endBgColor," 100%);")),null!==(g=e.marketingTag2)&&void 0!==g&&g.content&&"string"==typeof e.marketingTag2.content&&(e.marketingTag2.content=(0,n.richTextParser)(e.marketingTag2.content.replace(/'/g,'"'))||""),e.cardTitle&&"string"==typeof e.cardTitle&&(l=this.properties.isConfirmDialog?e.cardTitle:'<div style="text-overflow:ellipsis; overflow: hidden; white-space: nowrap;">'+e.cardTitle+"</div>",e.richTitle=(0,n.richTextParser)(l.replace(/'/g,'"'))||""),e.commonRules&&(e.commonRichRules=[],e.commonRules.forEach((function(t,a){var i=e.commonRules.length>1&&a===e.commonRules.length-1?'<div style="text-overflow:ellipsis; overflow: hidden; white-space: nowrap;">'+t+"</div>":t;e.commonRichRules[a]=i&&"string"==typeof i&&(0,n.richTextParser)(i.replace(/'/g,'"'))||""}))),null!=e&&e.discountTag&&"string"==typeof e.discountTag&&(e.discountTag=(0,n.richTextParser)(e.discountTag.replace(/'/g,'"'))||""),t>0&&(e.leftTopTag=e.mainTag||e.misTag||""),s=[],e.activityPresentTag&&s.push({type:"present",content:e.activityPresentTag}),e.isAutoRenew&&s.push({type:"autorenew",content:"随时取消"}),e.amortizationTag&&s.push({type:"amortization",content:e.amortizationTag}),e.mainTag&&e.misTag&&s.push({type:"mis",content:e.misTag}),e.discountTag&&s.push({type:"discount",content:e.discountTag}),1===e.recommendType&&e.couponExpireTime&&s.push({type:"countdown",content:""}),e.cardTagsArr=s.slice(0,2),e}}},Component);
},{isPage:false,isComponent:true,currentFile:'mobike/components/common/package-element/index.js'});require("mobike/components/common/package-element/index.js");