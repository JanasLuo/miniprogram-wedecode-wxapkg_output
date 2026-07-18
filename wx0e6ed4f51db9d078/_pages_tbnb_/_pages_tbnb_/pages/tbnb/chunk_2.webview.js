$gwx43_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_12 || [];
function gz$gwx43_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleCatchNone'])
Z([3,'framework-container'])
Z([[7],[3,'isError']])
Z([3,'page-error-container'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'platformName']],[1,'qunar']],[1,'error-img-qunar'],[1,'error-img']])
Z([[7],[3,'nullDefaultImg']])
Z([3,'error-text'])
Z([a,[[7],[3,'errorText']]])
Z([3,'handleGoHome'])
Z([3,'to-home-btn'])
Z([3,'none'])
Z([3,'去逛逛'])
Z([3,'common-page'])
Z([a,[3,'loading-content '],[[2,'?:'],[[7],[3,'isLoading']],[1,''],[1,'is-hide']]])
Z([[2,'==='],[[7],[3,'pageName']],[1,'housedetail']])
Z([3,'housedetail'])
Z([[7],[3,'isLoading']])
Z([[2,'?:'],[[7],[3,'isLoading']],[1,'is-hide'],[1,'']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_12=true;
var x=['./pages/tbnb/component/framework/index.wxml','./skeleton/houseDetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_12_1()
var hKAD=e_[x[0]].i
_ai(hKAD,x[1],e_,x[0],1,1)
var oLAD=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var cMAD=_v()
_(oLAD,cMAD)
if(_oz(z,2,e,s,gg)){cMAD.wxVkey=1
var oNAD=_n('view')
_rz(z,oNAD,'class',3,e,s,gg)
var lOAD=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(oNAD,lOAD)
var aPAD=_n('text')
_rz(z,aPAD,'class',6,e,s,gg)
var tQAD=_oz(z,7,e,s,gg)
_(aPAD,tQAD)
_(oNAD,aPAD)
var eRAD=_mz(z,'button',['catchtap',8,'class',1,'hoverClass',2],[],e,s,gg)
var bSAD=_oz(z,11,e,s,gg)
_(eRAD,bSAD)
_(oNAD,eRAD)
_(cMAD,oNAD)
}
else{cMAD.wxVkey=2
var oTAD=_n('view')
_rz(z,oTAD,'class',12,e,s,gg)
var xUAD=_n('view')
_rz(z,xUAD,'class',13,e,s,gg)
var oVAD=_v()
_(xUAD,oVAD)
if(_oz(z,14,e,s,gg)){oVAD.wxVkey=1
var fWAD=_v()
_(oVAD,fWAD)
var cXAD=_oz(z,15,e,s,gg)
var hYAD=_gd(x[0],cXAD,e_,d_)
if(hYAD){
var oZAD={}
var cur_globalf=gg.f
fWAD.wxXCkey=3
hYAD(oZAD,oZAD,fWAD,gg)
gg.f=cur_globalf
}
else _w(cXAD,x[0],10,59)
}
else{oVAD.wxVkey=2
var c1AD=_mz(z,'loading',['isMask',-1,'isLoading',16],[],e,s,gg)
_(oVAD,c1AD)
}
oVAD.wxXCkey=1
oVAD.wxXCkey=3
_(oTAD,xUAD)
var o2AD=_n('view')
_rz(z,o2AD,'class',17,e,s,gg)
var l3AD=_n('slot')
_(o2AD,l3AD)
_(oTAD,o2AD)
_(cMAD,oTAD)
}
cMAD.wxXCkey=1
cMAD.wxXCkey=3
_(r,oLAD)
hKAD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/tbnb/component/framework/index.wxml'] = [$gwx43_XC_12, './pages/tbnb/component/framework/index.wxml'];else __wxAppCode__['pages/tbnb/component/framework/index.wxml'] = $gwx43_XC_12( './pages/tbnb/component/framework/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/tbnb/component/framework/index.wxss'] = setCssToHead([".",[1],"sk-transparent{color:transparent!important}\n.",[1],"sk-opacity{opacity:0!important}\n.",[1],"sk-button{border:none!important;box-shadow:none!important;color:#efefef!important}\n.",[1],"sk-button,.",[1],"sk-image{background:#efefef!important}\n.",[1],"sk-pseudo::after,.",[1],"sk-pseudo::before{background:#efefef!important;background-image:none!important;border-color:transparent!important;color:transparent!important}\n.",[1],"sk-pseudo-rect::after,.",[1],"sk-pseudo-rect::before{border-radius:0!important}\n.",[1],"sk-pseudo-circle::after,.",[1],"sk-pseudo-circle::before{border-radius:50%!important}\n.",[1],"sk-container{background-color:initial;height:100%;left:0;overflow:hidden;position:absolute;top:0;width:100%}\n.",[1],"detail-wrapper{background:#f0f2f4;height:100vh;width:100vw}\n.",[1],"header-swiper{background:#e5e5e5;height:",[0,1088],";top:0;width:100%}\n.",[1],"detail-inner,.",[1],"header-swiper{left:0;position:absolute;z-index:1}\n.",[1],"detail-inner{padding-bottom:",[0,200],";top:",[0,544],";width:100vw}\n.",[1],"main-info-wrap{margin-left:",[0,24],";margin-right:",[0,24],";width:calc(100% - ",[0,48],")}\n.",[1],"top-module{background:#fff;border-radius:",[0,16],";box-shadow:0 ",[0,4]," ",[0,12]," 0 rgba(70,82,96,.08)}\n.",[1],"basic-wrap{background-color:#fff;border-radius:",[0,16],";padding-bottom:",[0,24],";position:relative}\n.",[1],"ribbon-wrap{background-repeat:no-repeat;background-size:",[0,702]," ",[0,80],";border-radius:",[0,16]," ",[0,16]," 0 0;height:",[0,80],";overflow:hidden;position:relative;width:",[0,702],"}\n.",[1],"basic-info{overflow:hidden;padding:",[0,24]," ",[0,32]," 0}\n.",[1],"basic-info-title{height:",[0,88],"}\n.",[1],"basic-info-youxuan{align-items:center;border-radius:",[0,4],";height:",[0,48],";margin-top:",[0,18],";overflow:hidden;width:100%}\n.",[1],"basic-info-tag{display:flex;flex-flow:row wrap;margin-top:",[0,18],";max-height:",[0,40],";overflow:hidden}\n.",[1],"basic-info-tag .",[1],"tag{border-radius:",[0,4],";font-size:",[0,20],";height:",[0,40],";margin:",[0,0]," ",[0,8]," ",[0,10]," 0;width:",[0,100],"}\n.",[1],"comment-map-wrap{align-content:center;display:flex;flex-direction:row;justify-content:space-between;margin-top:",[0,18],";max-height:",[0,144],";width:calc(100%)}\n.",[1],"comment-map-wrap .",[1],"comment-wrap{align-items:flex-start;background:#f7f8fc;border-radius:",[0,16],";display:flex;flex-direction:column;justify-content:center;margin-right:",[0,16],";max-height:",[0,144],";overflow:hidden;padding:",[0,16],";width:min-content}\n.",[1],"comment-map-wrap .",[1],"comment-wrap .",[1],"comment-score{align-items:flex-end;display:flex;justify-content:space-between}\n.",[1],"comment-map-wrap .",[1],"comment-wrap .",[1],"comment-score .",[1],"score-wrap{align-items:flex-end;display:flex;height:",[0,40],";width:",[0,60],"}\n.",[1],"comment-map-wrap .",[1],"comment-wrap .",[1],"comment-score .",[1],"score-wrap .",[1],"score{font-family:TujiaFont-Number;font-size:",[0,36],"}\n.",[1],"comment-map-wrap .",[1],"comment-wrap .",[1],"comment-score .",[1],"count-wrap{height:",[0,24],";margin-left:",[0,24],";width:",[0,50],"}\n.",[1],"comment-map-wrap .",[1],"map-wrap{align-items:center;background:#f7f8fc;background-image:url(https://pic.tujia.com/upload/festatic/publicImages/map_bg.png);background-position:100% 100%;background-repeat:no-repeat;background-size:",[0,434]," 100%;border-radius:",[0,16],";display:flex;flex:1 1 auto;justify-content:space-between;max-height:",[0,144],";overflow:hidden;padding:",[0,16],"}\n.",[1],"comment-map-wrap .",[1],"map-wrap .",[1],"left{height:",[0,104],";width:calc(100% - ",[0,116],")}\n.",[1],"comment-map-wrap .",[1],"map-wrap .",[1],"right{height:",[0,80],";margin-left:",[0,16],";width:",[0,100],"}\n.",[1],"calendar-module{background:#fff;border-radius:",[0,16],";box-shadow:0 ",[0,8]," ",[0,24]," 0 rgba(70,82,96,.08);margin:",[0,16]," 0;overflow:hidden;padding:",[0,20]," ",[0,0]," 0}\n.",[1],"calendar-module .",[1],"padding-con{padding:0 ",[0,32],"}\n.",[1],"calendar-module .",[1],"padding-con .",[1],"price-calendar{align-items:center;display:flex;justify-content:space-between;margin-bottom:",[0,32],";width:100%}\n.",[1],"calendar-module .",[1],"padding-con .",[1],"price-calendar .",[1],"price-calendar-item{align-items:center;display:flex}\n.",[1],"calendar-module .",[1],"padding-con .",[1],"price-calendar .",[1],"item-main{height:",[0,40],";width:",[0,140],"}\n.",[1],"calendar-module .",[1],"padding-con .",[1],"price-calendar .",[1],"week-txt{height:",[0,24],";width:",[0,90],"}\n.",[1],"calendar-module .",[1],"padding-con .",[1],"price-calendar .",[1],"day-txt{border-radius:",[0,100],";height:",[0,36],";width:",[0,78],"}\n.",[1],"calendar-module .",[1],"price-card-con{border-radius:0;overflow:hidden;padding-top:",[0,32],";position:relative}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card{position:relative;z-index:1}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card{box-sizing:border-box;margin-bottom:",[0,32],";padding:0 ",[0,32],";position:relative}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"pic{border-radius:",[0,8],";height:100%;max-height:",[0,268],";min-width:",[0,160],";position:absolute;width:",[0,160],"}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail{display:flex;flex-direction:column;padding-left:",[0,176],"}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box{display:flex;flex-direction:column}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-nav{align-items:center;display:flex;justify-content:space-between}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-nav .",[1],"card-detail-box-nav-tit{align-items:center;color:#333;display:flex;font-size:",[0,30],";font-weight:500;line-height:",[0,44],";width:100%}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-nav .",[1],"card-detail-box-nav-tit .",[1],"txt{height:",[0,44],";position:relative;width:",[0,240],"}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-nav .",[1],"card-detail-box-nav-tit .",[1],"arrow{height:",[0,20],";margin-left:",[0,20],";min-width:",[0,10],";width:",[0,10],"}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-info{height:",[0,34],";margin-top:",[0,8],"}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-regulation{margin-bottom:",[0,8],"}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-regulation .",[1],"item-con{display:flex;margin-top:",[0,8],"}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-regulation .",[1],"item-con .",[1],"item{height:",[0,34],";margin-right:",[0,12],"}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-regulation .",[1],"item-con .",[1],"item:first-child{width:",[0,72],"}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-regulation .",[1],"item-con .",[1],"item:last-child{width:",[0,220],"}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-booking{display:flex;justify-content:flex-end;margin-top:",[0,20],";position:relative}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-booking .",[1],"confirm-con{border-radius:",[0,4],";height:",[0,28],";left:0;margin-top:",[0,12],";padding:",[0,0]," ",[0,8],";position:absolute;width:",[0,96],"}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-booking .",[1],"booking-content{align-items:flex-end;display:flex}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-booking .",[1],"booking-content .",[1],"booking-content-detail{align-items:flex-end;display:flex;flex-direction:column}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-booking .",[1],"booking-content .",[1],"booking-content-detail .",[1],"price-nav{height:",[0,44],";width:",[0,79],"}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-booking .",[1],"booking-content .",[1],"booking-content-detail .",[1],"reduce-discount-wrap{align-items:center;border-radius:",[0,8],";display:flex;font-size:",[0,20],";font-weight:500;height:",[0,32],";margin-top:",[0,12],";overflow:hidden}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-booking .",[1],"booking-content .",[1],"booking-content-detail .",[1],"reduce-discount-wrap .",[1],"reduce-price-txt{align-items:center;display:flex;height:100%;width:",[0,124],"}\n.",[1],"calendar-module .",[1],"price-card-con .",[1],"price-card .",[1],"house-card .",[1],"card-detail .",[1],"card-detail-box .",[1],"card-detail-box-booking .",[1],"booking-content .",[1],"booking-content-btn{border-radius:",[0,12],";height:",[0,76],";margin-left:",[0,12],";width:",[0,76],"}\n@keyframes flush{0%{left:-100%}\n50%{left:0}\n100%{left:100%}\n}.",[1],"sk-loading{animation:flush 2s linear infinite;background:linear-gradient(270deg,hsla(0,0%,100%,0) 0,hsla(0,0%,100%,.85) 50%,hsla(0,0%,100%,0));bottom:0;position:absolute;top:0;width:100%;z-index:1}\n.",[1],"framework-container{align-items:center;background:#fff;display:flex;height:100vh;justify-content:center;width:100%}\n.",[1],"framework-container .",[1],"page-error-container{align-items:center;box-sizing:border-box;display:flex;flex-direction:column;margin-top:",[0,-100],"}\n.",[1],"framework-container .",[1],"page-error-container .",[1],"error-img{height:",[0,240],";width:",[0,320],"}\n.",[1],"framework-container .",[1],"page-error-container .",[1],"error-img-qunar{height:",[0,288],";width:",[0,500],"}\n.",[1],"framework-container .",[1],"page-error-container .",[1],"error-text{color:#666;font-size:",[0,28],";margin:",[0,37]," 0 ",[0,73],"}\n.",[1],"framework-container .",[1],"page-error-container .",[1],"to-home-btn{align-items:center;background:#0086f6;border-radius:",[0,80],";color:#fff;display:flex;font-size:",[0,32],";height:",[0,80],";justify-content:center;width:",[0,346],"}\n.",[1],"framework-container .",[1],"common-page,.",[1],"framework-container .",[1],"loading-content{height:100%;width:100%}\n.",[1],"framework-container .",[1],"common-page .",[1],"is-hide,.",[1],"framework-container .",[1],"loading-content .",[1],"is-hide{display:none}\n",],undefined,{path:"./pages/tbnb/component/framework/index.wxss"});
}