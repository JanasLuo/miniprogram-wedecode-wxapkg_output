$gwx48_XC_175=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_175 || [];
function gz$gwx48_XC_175_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_175_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_175_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_175_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPage']])
Z([3,'rocksContainer'])
Z([3,'navToLocSelect'])
Z([3,'onMmpHomepageBack'])
Z([3,'reloadPage'])
Z([[2,'||'],[[7],[3,'geoError']],[[7],[3,'geoErrorData']]])
Z([[7],[3,'locName']])
Z([[7],[3,'locState']])
Z([[7],[3,'locTempName']])
Z([[7],[3,'locType']])
Z([[7],[3,'navBarHeight']])
Z([[7],[3,'HOME_BACKGROUND_MODULE_ID']])
Z([3,'feedModule'])
Z([3,'list'])
Z([[7],[3,'FOOTER_MODULE_ID']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'geoError']]],[[2,'!'],[[7],[3,'geoErrorData']]]])
Z([[7],[3,'HOME_UNSERVICE_MODUlE_ID']])
Z(z[15])
Z([[7],[3,'HOME_PRODUCT_WITHOUT_MODUlE_ID']])
Z([[7],[3,'BAEGAIN_SHARE_COUPON']])
Z([3,'guessLocationSuccess'])
Z([3,'guessLocationFail'])
Z([[6],[[7],[3,'maskData']],[3,'maskShow']])
Z([3,'onMaskClose'])
Z([[7],[3,'maskData']])
Z([3,'home'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'indexError']],[[2,'!'],[[7],[3,'geoError']]]],[[2,'!'],[[7],[3,'geoErrorData']]]])
Z(z[4])
Z([[7],[3,'indexError']])
Z([3,'navLocSelect'])
Z([3,'geoOpenSettingCb'])
Z([3,'geoOpenSettingTap'])
Z([3,'geoReload'])
Z(z[5])
Z([[7],[3,'showSendRightsComp']])
Z([3,'handleRefreshWithoutPopup'])
Z([3,'handleRefreshProductList'])
Z([[7],[3,'cacheLoadingVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_175_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_175_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_175=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_175=true;
var x=['./waimai-bargain-sub1/pages/index/index.wxml','../basePage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_175_1()
var aP5B=_v()
_(r,aP5B)
if(_oz(z,0,e,s,gg)){aP5B.wxVkey=1
var bS5B=_n('loginCard')
_(aP5B,bS5B)
var oT5B=_n('rocks-container')
_rz(z,oT5B,'id',1,e,s,gg)
var fW5B=_mz(z,'header-container',['bind:navToLocSelect',2,'bind:onMmpHomepageBack',1,'bind:reloadPage',2,'geoError',3,'locName',4,'locState',5,'locTemp',6,'locType',7,'navBarHeight',8,'slot',9],[],e,s,gg)
_(oT5B,fW5B)
var cX5B=_mz(z,'feed-module',['id',12,'slot',1],[],e,s,gg)
_(oT5B,cX5B)
var hY5B=_n('footer')
_rz(z,hY5B,'slot',14,e,s,gg)
_(oT5B,hY5B)
var xU5B=_v()
_(oT5B,xU5B)
if(_oz(z,15,e,s,gg)){xU5B.wxVkey=1
var oZ5B=_n('home-unservice')
_rz(z,oZ5B,'slot',16,e,s,gg)
_(xU5B,oZ5B)
}
var oV5B=_v()
_(oT5B,oV5B)
if(_oz(z,17,e,s,gg)){oV5B.wxVkey=1
var c15B=_n('home-product-without')
_rz(z,c15B,'slot',18,e,s,gg)
_(oV5B,c15B)
}
var o25B=_n('banner_share_coupon_module')
_rz(z,o25B,'slot',19,e,s,gg)
_(oT5B,o25B)
xU5B.wxXCkey=1
xU5B.wxXCkey=3
oV5B.wxXCkey=1
oV5B.wxXCkey=3
_(aP5B,oT5B)
var l35B=_n('pindan-notification')
_(aP5B,l35B)
var a45B=_n('pindan-invite')
_(aP5B,a45B)
var t55B=_mz(z,'guess-location',['bind:foundLocation',20,'bind:noFoundLocation',1],[],e,s,gg)
_(aP5B,t55B)
var e65B=_n('view')
var b75B=_v()
_(e65B,b75B)
if(_oz(z,22,e,s,gg)){b75B.wxVkey=1
var o85B=_mz(z,'navigate-mask-container',['bind:onClickMask',23,'maskData',1],[],e,s,gg)
_(b75B,o85B)
}
b75B.wxXCkey=1
b75B.wxXCkey=3
_(aP5B,e65B)
var x95B=_n('bottom-module')
_(aP5B,x95B)
var o05B=_n('float-marker-buttom-module')
_(aP5B,o05B)
var fA6B=_n('subscribe-guide')
_rz(z,fA6B,'page',25,e,s,gg)
_(aP5B,fA6B)
var eR5B=_v()
_(aP5B,eR5B)
if(_oz(z,26,e,s,gg)){eR5B.wxVkey=1
var cB6B=_mz(z,'errorview',['bind:onRefreshClick',27,'error',1],[],e,s,gg)
_(eR5B,cB6B)
}
var hC6B=_n('market-popup-module')
_(aP5B,hC6B)
var oD6B=_n('tm')
_(aP5B,oD6B)
var cE6B=_n('switch-popup')
_(aP5B,cE6B)
var oF6B=_n('back-modal')
_(aP5B,oF6B)
var lG6B=_n('custom-tab-bar')
_(aP5B,lG6B)
var aH6B=_n('back-app-button')
_(aP5B,aH6B)
var tI6B=_mz(z,'geo-module',['bindnavloc',29,'bindopenlocsetting',1,'bindopensettingtap',2,'bindreload',3,'error',4],[],e,s,gg)
_(aP5B,tI6B)
var eJ6B=_n('guide-popup')
_(aP5B,eJ6B)
eR5B.wxXCkey=1
eR5B.wxXCkey=3
}
var tQ5B=_v()
_(r,tQ5B)
if(_oz(z,34,e,s,gg)){tQ5B.wxVkey=1
var bK6B=_mz(z,'send-rights-comp',['bind:pageRefresh',35,'bind:productListRefresh',1],[],e,s,gg)
_(tQ5B,bK6B)
}
var oL6B=_n('roo-mini-dy-loading')
_rz(z,oL6B,'visible',37,e,s,gg)
var xM6B=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,oL6B,gg);
xM6B.pop()
_(r,oL6B)
aP5B.wxXCkey=1
aP5B.wxXCkey=3
tQ5B.wxXCkey=1
tQ5B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_175";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_175();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/pages/index/index.wxml'] = [$gwx48_XC_175, './waimai-bargain-sub1/pages/index/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/pages/index/index.wxml'] = $gwx48_XC_175( './waimai-bargain-sub1/pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-bargain-sub1/pages/index/index.wxss'] = setCssToHead([[2,"./waimai-bargain-sub1/app.wxss"],".",[1],"no-net-container{background:#fff;height:100%;left:0;position:fixed;top:0;width:100%}\n.",[1],"no-net{align-items:center;display:flex;flex-direction:column;left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:100%}\n.",[1],"no-net-img{height:",[0,231],";width:",[0,252],"}\n.",[1],"no-net-txt{color:#666;font-size:",[0,28],";margin:",[0,30]," 0 ",[0,40],"}\n.",[1],"refresh-btn{background-color:#ffd161;border-radius:",[0,4],";color:#333;font-size:",[0,32],";height:",[0,68],";width:",[0,240],"}\nbody{background:#f5f5f5;color:#666;font-size:",[0,22],";height:100%}\n::-webkit-scrollbar{color:transparent;height:0;width:0}\n.",[1],"page-container{background:linear-gradient(#fff,#f5f5f6 ",[0,340],",#f5f5f6);overflow:visible;position:relative;z-index:2}\n.",[1],"page-container-border-radius{border-top-left-radius:",[0,48],";border-top-right-radius:",[0,48],"}\n.",[1],"page-container-fixed{height:100%}\n.",[1],"index-container-fixed{display:flex;flex-direction:column;height:100%}\n.",[1],"poi-list-holder{display:inline-block;min-height:100vh;min-height:calc(100vh - ",[0,160],");overflow-x:hidden;width:100%}\n.",[1],"backdrop{background-color:initial;bottom:0;left:0;position:absolute;right:0;top:0;z-index:10}\n.",[1],"arrow-icon{background:#49484b;height:",[0,28],";position:absolute;right:",[0,11],";top:",[0,-8],";transform:rotate(45deg);width:",[0,22],"}\n.",[1],"address-icon{width:",[0,30],"}\n.",[1],"phone-icon{width:",[0,27],"}\n.",[1],"address-icon,.",[1],"phone-icon{height:",[0,34],";margin-right:",[0,20],"}\n.",[1],"type-wrap{background-color:#fff;z-index:1}\n.",[1],"poi-list-header{background:#f5f5f6;color:#222426;font-size:",[0,40],";font-weight:700;height:",[0,76],";position:relative}\n.",[1],"poi-list{color:#333;position:relative;z-index:0}\n.",[1],"back-top-img{bottom:",[0,20],";height:",[0,84],";position:fixed;right:",[0,20],";width:",[0,84],"}\n.",[1],"loading-data{color:#999;font-size:",[0,24],";height:",[0,120],";width:100%}\n.",[1],"btn-show-all{background:#fff;border:",[0,1]," solid #c4c4c4;border-radius:",[0,64],";color:#576b95;height:",[0,64],";width:",[0,240],"}\n.",[1],"filter-header{position:relative}\n.",[1],"filter-header-fixed .",[1],"filter-header{position:fixed;top:40px}\n.",[1],"error-no-poi:before{margin-bottom:",[0,30],";margin-top:",[0,30],"}\nwx-swiper .",[1],"wx-swiper-dots-horizontal{height:",[0,20],";padding-top:",[0,20],"}\n.",[1],"no-more{align-items:center;color:#999;display:flex;font-size:",[0,24],";justify-content:center;margin-bottom:",[0,80],";margin-top:",[0,20],";padding:0 ",[0,20],";white-space:nowrap}\n.",[1],"no-more::after,.",[1],"no-more::before{background:#e4e4e4;content:\x22\x22;flex:1;height:",[0,1],"}\n.",[1],"no-more::before{margin-right:",[0,20],"}\n.",[1],"no-more::after{margin-left:",[0,20],"}\n.",[1],"sticky{position:sticky;position:-webkit-sticky;top:0;z-index:2}\n.",[1],"header-index-holder{height:",[0,80],";margin:",[0,8]," 0 ",[0,14],"}\n.",[1],"header-index-holder2{height:",[0,80],";margin:0 0 ",[0,14],";position:relative;z-index:1}\n.",[1],"guide-layer{align-items:center;background:rgba(0,0,0,.9);bottom:0;display:flex;height:",[0,86],";justify-content:space-between;position:fixed;width:100%;z-index:3}\n.",[1],"with-tab-bar{bottom:",[0,96],";padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"guide-close-layer{align-items:center;background:hsla(0,0%,100%,.2);border-radius:0 0 ",[0,12]," 0;display:flex;height:",[0,32],";justify-content:center;left:0;position:absolute;top:0;width:",[0,40],"}\n.",[1],"guide-close-btn{height:",[0,18],";position:relative;width:",[0,18],"}\n.",[1],"guide-close-btn::after,.",[1],"guide-close-btn::before{background:hsla(0,0%,100%,.7);content:\x22 \x22;height:",[0,18],";position:absolute;right:",[0,10],";width:",[0,2],"}\n.",[1],"guide-close-btn::before{transform:rotate(45deg)}\n.",[1],"guide-close-btn::after{transform:rotate(-45deg)}\n.",[1],"guide-tips{color:#fff;font-family:PingFangSC-Regular;margin-left:",[0,38],";max-width:",[0,490],";overflow-x:hidden;text-overflow:ellipsis}\n.",[1],"guide-login-btn,.",[1],"guide-tips{font-size:",[0,28],";letter-spacing:0;text-align:left;white-space:nowrap}\n.",[1],"guide-login-btn{background:#ffd161;border-radius:",[0,4],";color:#333;font-family:PingFangSC-Medium;margin-right:",[0,32],";padding:",[0,9]," ",[0,42],"}\n.",[1],"invite-card-container{background:#fff;box-sizing:border-box;padding-top:",[0,10],";position:fixed;top:0;width:100%;z-index:4}\n#title_address_area,#title_search{animation:fadeIn .5s ease-in-out;flex:none;transform:translateZ(0);width:100%}\n.",[1],"placeholder-for-tab-bar{color:transparent;height:",[0,96],";width:100%}\n@keyframes fadeIn{from{opacity:0}\nto{opacity:1}\n}.",[1],"index-container-wrapper{padding-top:",[0,24],"}\n.",[1],"back-top-line{background:linear-gradient(45deg,#ffe14d,#ffc34d);height:",[0,50],";position:fixed;width:100%;z-index:1}\n.",[1],"module{box-sizing:border-box;padding:0 ",[0,24],"}\n.",[1],"right-half-module{box-sizing:border-box;padding:",[0,1]," ",[0,0],"}\n.",[1],"index-no-pois{background:#f5f5f6}\n.",[1],"tianjiang-bottom-tip{align-items:center;background:#ff624a;border-radius:",[0,9],";bottom:",[0,15],";box-shadow:0 ",[0,2]," ",[0,8]," 0 rgba(0,0,0,.27);color:#fff;display:flex;font-size:",[0,24],";left:30%;padding:",[0,10]," ",[0,20],";position:fixed;z-index:99999999}\n.",[1],"tianjiang-bottom-tip-icon{height:",[0,32],";margin-right:",[0,10],";width:",[0,32],"}\n.",[1],"with-tianjiang-tab-bar{bottom:",[0,111],"}\n.",[1],"coin-animation{bottom:",[0,200],";position:fixed;right:",[0,50],"}\n.",[1],"gildclass{animation:myfirst 3s;animation-delay:3s;animation-fill-mode:forwards;animation-timing-function:cubic-bezier(.14,-.2,1,.18);height:",[0,60],";width:",[0,60],"}\n@keyframes myfirst{10%{width:15px}\n20%{transform:translate(-80px,-80px);width:25px}\n50%{transform:translate(-180px,-180px);width:25px}\n75%{transform:translate(-250px,-250px);width:25px}\n100%{margin-top:1000px;opacity:0;transform:translate(-300px,-300px);width:40px}\n}.",[1],"search-input{background:#fff;border-radius:",[0,34],";height:",[0,68],";margin:",[0,76]," ",[0,24]," ",[0,10],";position:relative;z-index:2}\n.",[1],"breatheBtn{animation:breathe1 1.1s infinite}\n.",[1],"Layer,.",[1],"modal-layer{z-index:999999!important}\n@keyframes breathe1{0%{transform:scale(1)}\n50%{transform:scale(1.1)}\n100%{transform:scale(1)}\n}.",[1],"common-no-scrollbar ::-webkit-scrollbar{color:transparent;display:none;height:0;width:0}\n.",[1],"custom-block-error-view{background-color:initial!important;padding-top:0!important;width:100%!important}\n.",[1],"skeleton-container{align-items:center;display:flex;flex-direction:row;width:",[0,750],"}\n.",[1],"title-skeleton{margin-left:",[0,24],";padding-bottom:",[0,5],"}\n.",[1],"locline-skeleton{box-sizing:border-box;display:flex;flex-direction:row;justify-content:space-between;padding:",[0,15]," ",[0,24]," 0;width:100%}\n.",[1],"search-skeleton{padding:",[0,14]," ",[0,24]," ",[0,12],"}\n.",[1],"kingkong-skeleton{padding:",[0,12]," ",[0,24],"}\n.",[1],"SendRightsFailCard .",[1],"Modal-info{border-radius:",[0,15],";height:",[0,340],";justify-content:center;padding:",[0,12],";width:",[0,502],"}\n.",[1],"Countdown.",[1],"countdown-custom.",[1],"Countdown-light .",[1],"item{color:#ff250d;height:unset;width:unset}\n.",[1],"Countdown.",[1],"countdown-custom.",[1],"Countdown-light .",[1],"colons{color:#ff250d;margin:0}\n.",[1],"fee-popup-container{z-index:99999999!important}\n.",[1],"fee-popup-container .",[1],"Drawer-content{min-height:0}\n.",[1],"Countdown.",[1],"dinner-sale-popup-countDown.",[1],"Countdown-dark .",[1],"colons{color:#222426;text-align:center;width:",[0,20],"}\n.",[1],"Countdown.",[1],"dinner-sale-popup-v2-countDown.",[1],"Countdown-dark .",[1],"colons{color:#222426;margin:0!important;text-align:center;width:",[0,12],"}\n.",[1],"Countdown.",[1],"dinner-sale-popup-v2-countDown.",[1],"Countdown-dark .",[1],"item{background:#ffe7ee;border-radius:",[0,10],";color:#222426;font-family:PingFangSC-Medium;font-size:",[0,18],";font-weight:500;height:",[0,26],";line-height:",[0,26],";width:",[0,26],"}\n.",[1],"Countdown.",[1],"dinner-sale-popup-v2-countDown.",[1],"Countdown-dark .",[1],"item,.",[1],"Countdown.",[1],"dinner-sale-popup-v2-countDown.",[1],"Countdown-dark .",[1],"ms-item{background:#ffe7ee!important;border-radius:",[0,10],"!important;color:#222426!important;font-family:PingFangSC-Medium;font-size:",[0,18],"!important;font-weight:500!important;height:",[0,26],"!important;line-height:",[0,26],"!important;width:",[0,26],"!important}\n.",[1],"Countdown.",[1],"dinner-sale-popup-v2-countDown.",[1],"Countdown-dark .",[1],"ms-item{color:#ff250d!important}\n.",[1],"Countdown.",[1],"dinner-sale-popup-v2-countDown.",[1],"Countdown-dark .",[1],"ms-numbers{height:",[0,26],"!important;width:",[0,26],"!important}\n.",[1],"Countdown.",[1],"dinner-sale-popup-v2-countDown.",[1],"Countdown-dark .",[1],"ms-number{height:",[0,26],"!important}\n.",[1],"Countdown.",[1],"dinner-sale-popup-v2-countDown .",[1],"ms-animation{animation:ms-animation-v2-key 1s steps(10) infinite!important}\n@keyframes ms-animation-v2-key{from{transform:translateY(0)}\nto{transform:translateY(calc(",[0,-26]," * 10))}\n}.",[1],"Countdown.",[1],"dinner-car-countdown.",[1],"Countdown-dark .",[1],"item{background-color:#fff!important;border:",[0,1]," solid #ffbdb5;border-radius:",[0,11],"!important;color:#ff250d!important;font-size:",[0,20],"!important;height:",[0,30],"!important;line-height:",[0,30],"!important;width:",[0,30],"!important}\n.",[1],"Countdown.",[1],"dinner-car-countdown.",[1],"Countdown-dark .",[1],"colons{line-height:",[0,30],"!important}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./waimai-bargain-sub1/pages/index/index.wxss:1:17498)",{path:"./waimai-bargain-sub1/pages/index/index.wxss"});
}