$gwx36_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_20 || [];
function gz$gwx36_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'personTipsInfoShow']],[[6],[[7],[3,'personTipsInfo']],[3,'msg']]])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'personTipsInfo']],[3,'type']],[1,'riding']],[1,'riding-person-tips'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'personTipsInfo']],[3,'type']],[1,'newIndex']],[1,'index-person-tips new-index-person-tips'],[1,'index-person-tips']]])
Z([a,[3,'background: '],[[7],[3,'bgImg']],[3,';']])
Z([a,[3,'tip-con '],[[2,'?:'],[[7],[3,'isSetPicLocationClass']],[1,'set-tip-baseline'],[1,'']]])
Z([[6],[[7],[3,'personTipsInfo']],[3,'icon']])
Z([a,[3,'icon '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'personTipsInfo']],[3,'type']],[1,2]],[1,'super-park'],[1,'']]])
Z(z[4])
Z([[2,'&&'],[[6],[[7],[3,'personTipsInfo']],[3,'imgUrl']],[[6],[[7],[3,'redTipsPicBtn']],[3,'title']]])
Z([3,'handleRedTipsPic'])
Z([3,'tip-can-hide'])
Z([1,true])
Z([[6],[[7],[3,'personTipsInfo']],[3,'buttonAction']])
Z([a,z[5][1],[[2,'?:'],[[7],[3,'isShowRedTipsPic']],[1,'pic-up-arrow'],[1,'pic-down-arrow']]])
Z([3,'https://s3plus.meituan.net/static-prod01/com.sankuai.bike.mp.main-files/qcloud/red-tips-btn-close-6d96773120.png'])
Z([[6],[[7],[3,'personTipsInfo']],[3,'buttons']])
Z([3,'index'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'personTipsInfo']],[3,'imgUrl']]],[[6],[[6],[[7],[3,'personTipsInfo']],[3,'buttons']],[3,'length']]])
Z([3,'personBtnClick'])
Z([1,'new-index-tip-btn'])
Z([[6],[[7],[3,'item']],[3,'action']])
Z([[6],[[7],[3,'item']],[3,'actionData']])
Z([a,[3,'color:'],[[2,'||'],[[7],[3,'buttonFontColor']],[[7],[3,'color']]],[3,'; background: '],[[7],[3,'buttonBgColor']],[3,'; border-color: '],[[7],[3,'buttonBorderColor']]])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'btn-icon'])
Z(z[22])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'personTipsInfo']],[3,'imgUrl']]],[[6],[[7],[3,'personTipsInfo']],[3,'buttonTips']]])
Z(z[17])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'personTipsInfo']],[3,'type']],[1,'newIndex']],[1,'new-index-tip-btn'],[1,'tip-btn']])
Z([[6],[[7],[3,'personTipsInfo']],[3,'buttonLink']])
Z(z[11])
Z([a,z[21][1],z[21][2],z[21][3],z[21][4],z[21][5],z[21][6]])
Z([[6],[[7],[3,'personTipsInfo']],[3,'buttonIcon']])
Z(z[23])
Z(z[31])
Z([[2,'&&'],[[6],[[7],[3,'personTipsInfo']],[3,'imgUrl']],[[2,'!'],[[2,'||'],[[2,'==='],[[7],[3,'refreshType']],[1,2]],[[2,'==='],[[7],[3,'refreshType']],[1,4]]]]])
Z([3,'previewClick'])
Z([a,[3,'tip-img '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'personTipsInfo']],[3,'imgUrl']],[[2,'||'],[[2,'==='],[[7],[3,'refreshType']],[1,3]],[[2,'!'],[[7],[3,'refreshType']]]]],[[2,'?:'],[[2,'||'],[[2,'==='],[[7],[3,'isShowRedTipsPic']],[1,0]],[[2,'!'],[[7],[3,'isChangeClose']]]],[1,'close-hide'],[[2,'?:'],[[7],[3,'isShowRedTipsPic']],[1,'pic-show-animation'],[1,'pic-hide-animation']]],[1,'close-hide']]])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'personTipsInfo']],[3,'nearestMplId']],[[2,'!=='],[[7],[3,'personTipsInfo']],[[2,'-'],[1,1]]]],[[6],[[7],[3,'personTipsInfo']],[3,'imgUrl']],[1,'']])
Z([[2,'&&'],[[6],[[7],[3,'personTipsInfo']],[3,'nearestMplId']],[[2,'!=='],[[7],[3,'personTipsInfo']],[[2,'-'],[1,1]]]])
Z([3,'img-show-bg'])
Z([[6],[[7],[3,'personTipsInfo']],[3,'imgUrl']])
Z(z[38])
Z([3,'tip-img-btn'])
Z([3,'img-show'])
Z([3,'aspectFit'])
Z(z[40])
Z([[2,'&&'],[[6],[[7],[3,'personTipsInfo']],[3,'nearestMplId']],[[2,'!=='],[[6],[[7],[3,'personTipsInfo']],[3,'nearestMplId']],[[2,'-'],[1,1]]]])
Z([3,'big-show-btn'])
Z([3,'https://s3plus.meituan.net/static-prod01/com.sankuai.bike.mp.main-files/qcloud/scale_full_screen-f466f88764.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_20=true;
var x=['./mobike/components/index-person-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_20_1()
var bQT=_v()
_(r,bQT)
if(_oz(z,0,e,s,gg)){bQT.wxVkey=1
var oRT=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oTT=_n('view')
_rz(z,oTT,'class',3,e,s,gg)
var fUT=_v()
_(oTT,fUT)
if(_oz(z,4,e,s,gg)){fUT.wxVkey=1
var oXT=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(fUT,oXT)
}
var cVT=_v()
_(oTT,cVT)
if(_oz(z,7,e,s,gg)){cVT.wxVkey=1
var cYT=_mz(z,'view',['bindtap',8,'class',1,'data-isclick',2,'data-type',3],[],e,s,gg)
var oZT=_mz(z,'image',['class',12,'src',1],[],e,s,gg)
_(cYT,oZT)
_(cVT,cYT)
}
var l1T=_v()
_(oTT,l1T)
var a2T=function(e4T,t3T,b5T,gg){
var x7T=_v()
_(b5T,x7T)
if(_oz(z,16,e4T,t3T,gg)){x7T.wxVkey=1
var o8T=_mz(z,'view',['bind:tap',17,'class',1,'data-action',2,'data-actiondata',3,'style',4],[],e4T,t3T,gg)
var f9T=_v()
_(o8T,f9T)
if(_oz(z,22,e4T,t3T,gg)){f9T.wxVkey=1
var c0T=_mz(z,'image',['class',23,'src',1],[],e4T,t3T,gg)
_(f9T,c0T)
}
f9T.wxXCkey=1
f9T.wxXCkey=3
_(x7T,o8T)
}
x7T.wxXCkey=1
x7T.wxXCkey=3
return b5T
}
l1T.wxXCkey=4
_2z(z,14,a2T,e,s,gg,l1T,'item','index','index')
var hWT=_v()
_(oTT,hWT)
if(_oz(z,25,e,s,gg)){hWT.wxVkey=1
var hAU=_mz(z,'view',['bind:tap',26,'class',1,'data-link',2,'data-type',3,'style',4],[],e,s,gg)
var oBU=_v()
_(hAU,oBU)
if(_oz(z,31,e,s,gg)){oBU.wxVkey=1
var cCU=_mz(z,'image',['class',32,'src',1],[],e,s,gg)
_(oBU,cCU)
}
oBU.wxXCkey=1
oBU.wxXCkey=3
_(hWT,hAU)
}
fUT.wxXCkey=1
fUT.wxXCkey=3
cVT.wxXCkey=1
cVT.wxXCkey=3
hWT.wxXCkey=1
hWT.wxXCkey=3
_(oRT,oTT)
var xST=_v()
_(oRT,xST)
if(_oz(z,34,e,s,gg)){xST.wxVkey=1
var oDU=_mz(z,'view',['bindtap',35,'class',1,'data-url',2],[],e,s,gg)
var lEU=_v()
_(oDU,lEU)
if(_oz(z,38,e,s,gg)){lEU.wxVkey=1
var tGU=_mz(z,'image',['class',39,'src',1],[],e,s,gg)
_(lEU,tGU)
}
var aFU=_v()
_(oDU,aFU)
if(_oz(z,41,e,s,gg)){aFU.wxVkey=1
}
var eHU=_n('view')
_rz(z,eHU,'class',42,e,s,gg)
var oJU=_mz(z,'image',['class',43,'mode',1,'src',2],[],e,s,gg)
_(eHU,oJU)
var bIU=_v()
_(eHU,bIU)
if(_oz(z,46,e,s,gg)){bIU.wxVkey=1
var xKU=_mz(z,'image',['class',47,'src',1],[],e,s,gg)
_(bIU,xKU)
}
bIU.wxXCkey=1
bIU.wxXCkey=3
_(oDU,eHU)
lEU.wxXCkey=1
lEU.wxXCkey=3
aFU.wxXCkey=1
_(xST,oDU)
}
xST.wxXCkey=1
xST.wxXCkey=3
_(bQT,oRT)
}
bQT.wxXCkey=1
bQT.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobike/components/index-person-tips/index.wxml'] = [$gwx36_XC_20, './mobike/components/index-person-tips/index.wxml'];else __wxAppCode__['mobike/components/index-person-tips/index.wxml'] = $gwx36_XC_20( './mobike/components/index-person-tips/index.wxml' );
	;__wxRoute = "mobike/components/index-person-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobike/components/index-person-tips/index.js";define("mobike/components/index-person-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").wx,i=require("../../utils/main");require("../../app"),e=[{title:"查看"},{title:"隐藏"}],(0,i.MComponent)({options:{multipleSlots:!0},data:{bgColorArr:["linear-gradient(90deg, #64759F 0%,  #4F5C7E 100%)"],colorArr:["#fff"],isShowRedTipsPic:0,redTipsPicBtn:e[1],refreshType:"",buttonBgColor:"",buttonFontColor:"",buttonBorderColor:"",isSetPicLocationClass:!1,isChangeClose:!1},properties:{personTipsInfoShow:Boolean,personTipsInfo:{type:Object,value:{},observer:function(){this.handleHeaderTipsType()}},showRedTipsPic:{type:Boolean,value:!1,observer:function(e){this.handleRedTipsPic({value:e,isTrigger:!1})}},refreshBarType:{type:Number,observer:function(e){this.setData({refreshType:e})}}},detached:function(){this.setData({isChangeClose:!1})},methods:{handleHeaderTipsType:function(){var e,t,i,o="",r="",n=this.properties.personTipsInfo||{},s=this.properties.personTipsInfo&&this.properties.personTipsInfo.type;null!=n&&n.imgUrl&&(this.handleRedTipsPicLocation(),e=Number(n.refreshBar),this.setData({refreshType:e}),this.handleRedTipsPic({value:3===e})),s>=1&&s<=5?(r=this.data.bgColorArr[0],o=this.data.colorArr[0],this.setData({bgImg:r,color:o})):"riding"===s?this.setData({bgImg:n.bgColor||this.data.bgColorArr[0],color:n.fontColor||this.data.colorArr[0]}):"newIndex"===s&&((t=n.bgColor)?t.indexOf(",")>-1&&(i=t.split(","),t=i.length>=2?"linear-gradient(90deg, ".concat(i[0]," 0%, ").concat(i[1]," 100%);"):"linear-gradient(90deg, ".concat(i[0]," 0%, ").concat(i[0]," 100%);")):t=this.data.bgColorArr[0],this.setData({bgImg:t,color:(null==n?void 0:n.fontColor)||this.data.colorArr[0],buttonBgColor:(null==n?void 0:n.buttonBgColor)||"transparent",buttonFontColor:(null==n?void 0:n.buttonFontColor)||"#fff",buttonBorderColor:(null==n?void 0:n.buttonBorderColor)||"#fff"}))},personBtnClick:(0,i.throttle)((function(e){var t,i=(null===(t=e.currentTarget)||void 0===t?void 0:t.dataset)||{},o=(null==i?void 0:i.type)||"",r=(null==i?void 0:i.link)||"",n=(null==i?void 0:i.action)||"",s=(null==i?void 0:i.actiondata)||"";this.triggerEvent("personBtnClick",{type:o,link:r,action:n,actionData:s})}),1e3),handleRedTipsPic:function(){var t,o,r,n=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},s=n.value,a=void 0===s?"":s,l=n.isTrigger,d=void 0===l||l,c=null===(t=n.currentTarget)||void 0===t||null===(o=t.dataset)||void 0===o?void 0:o.isclick;c&&this.setData({refreshType:""}),r=i.is.boolean(a)?a:!this.data.isShowRedTipsPic,(i.is.boolean(a)&&a||c)&&!this.data.isChangeClose&&this.setData({isChangeClose:!0}),this.setData({isShowRedTipsPic:r,redTipsPicBtn:(null==e?void 0:e[Number(r)])||{}}),d&&this.triggerEvent("changeRedTipsPicShow",{isShow:r,isClick:c,isChangeClose:this.data.isChangeClose})},handleRedTipsPicLocation:function(){var e,t;this.createSelectorQuery&&(e=this,(t=this.createSelectorQuery())&&(t.selectAll(".break-line-imgurl").boundingClientRect(),t.exec((function(t){var i,o;((null===(i=t[0])||void 0===i||null===(o=i[0])||void 0===o?void 0:o.height)||"")>25?e.setData({isSetPicLocationClass:!0}):e.setData({isSetPicLocationClass:!1})}))))},previewClick:(0,i.throttle)((function(e){var o,r,n,s,a=(null===(o=e.currentTarget)||void 0===o||null===(r=o.dataset)||void 0===r?void 0:r.url)||"",l=null===(n=this.properties)||void 0===n||null===(s=n.personTipsInfo)||void 0===s?void 0:s.nearestMplId;l&&-1!==l&&a&&(t.previewImage({urls:[a]}),i.ticker.spock.previewBtnClick({type:1}))}),1e3)}},Component);
},{isPage:false,isComponent:true,currentFile:'mobike/components/index-person-tips/index.js'});require("mobike/components/index-person-tips/index.js");