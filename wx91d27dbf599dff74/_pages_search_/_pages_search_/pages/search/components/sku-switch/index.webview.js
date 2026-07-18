$gwx29_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_17 || [];
function gz$gwx29_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
Z([3,'onTouchEnd'])
Z([3,'onTouchStart'])
Z([3,'onTouchMove'])
Z([a,[3,'sku-switch '],[[7],[3,'animate']]])
Z([[2,'+'],[[2,'+'],[1,'top: '],[[2,'?:'],[[2,'>'],[[7],[3,'navHeight']],[1,0]],[[7],[3,'navHeight']],[1,0]]],[1,'px;']])
Z([3,'switch-wrap'])
Z([3,'switch-main'])
Z([[7],[3,'list']])
Z([3,'sku'])
Z([3,'onAnimateEnd'])
Z([3,'switch-card'])
Z([3,'onToItem'])
Z([3,'switch-img'])
Z([[7],[3,'index']])
Z([3,'img'])
Z([[6],[[7],[3,'item']],[3,'image']])
Z([3,'tips'])
Z([3,'page'])
Z([3,'big'])
Z([a,[[6],[[7],[3,'item']],[3,'order']]])
Z([a,[3,'/'],[[6],[[7],[3,'item']],[3,'count']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'stockStatus']],[1,'无货']])
Z([3,'empty'])
Z([3,'无货'])
Z([3,'switch-area'])
Z([3,'switch-info'])
Z([3,'color'])
Z([a,[[6],[[7],[3,'item']],[3,'color']],[3,'：']])
Z([3,'price'])
Z([3,'¥ '])
Z([3,'int'])
Z([a,[[6],[[6],[[7],[3,'item']],[3,'priceShow']],[1,0]]])
Z([a,[3,'.'],[[6],[[6],[[7],[3,'item']],[3,'priceShow']],[1,1]]])
Z([3,'shop'])
Z([a,[[6],[[7],[3,'item']],[3,'shopName']]])
Z([3,'switch-ctrl'])
Z([3,'onFavorite'])
Z([a,[3,'switch-btn favorite '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isFavorited']],[1,'active'],[1,'']]])
Z(z[14])
Z([3,'text'])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'isFavorited']],[1,'已收藏'],[1,'收藏']]])
Z([3,'onAddCart'])
Z([a,[3,'switch-btn cart '],[[2,'?:'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'item']],[3,'stockStatus']],[1,'无货']],[[2,'>='],[[6],[[7],[3,'item']],[3,'cartNumber']],[1,200]]],[1,'disabled'],[1,'']]])
Z(z[14])
Z(z[40])
Z([3,'加入购物车'])
Z([[2,'>'],[[6],[[7],[3,'item']],[3,'cartNumber']],[1,0]])
Z([3,'cart-bubble'])
Z([a,[[2,'?:'],[[2,'>'],[[6],[[7],[3,'item']],[3,'cartNumber']],[1,99]],[1,'99+'],[[6],[[7],[3,'item']],[3,'cartNumber']]]])
Z([[6],[[7],[3,'item']],[3,'hasSimilar']])
Z([3,'onSimilar'])
Z([3,'switch-btn similar'])
Z(z[14])
Z(z[40])
Z([3,'看相似'])
Z([3,'onClose'])
Z([3,'switch-close'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_17=true;
var x=['./pages/search/components/sku-switch/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_17_1()
var l72=_v()
_(r,l72)
if(_oz(z,0,e,s,gg)){l72.wxVkey=1
var a82=_mz(z,'view',['bind:touchend',1,'bind:touchstart',1,'catch:touchmove',2,'class',3,'style',4],[],e,s,gg)
var t92=_n('view')
_rz(z,t92,'class',6,e,s,gg)
var e02=_n('view')
_rz(z,e02,'class',7,e,s,gg)
var bA3=_v()
_(e02,bA3)
var oB3=function(oD3,xC3,fE3,gg){
var hG3=_mz(z,'view',['catch:transitionend',10,'class',1],[],oD3,xC3,gg)
var oH3=_mz(z,'view',['catch:tap',12,'class',1,'data-index',2],[],oD3,xC3,gg)
var cI3=_mz(z,'image',['class',15,'src',1],[],oD3,xC3,gg)
_(oH3,cI3)
var oJ3=_n('view')
_rz(z,oJ3,'class',17,oD3,xC3,gg)
var aL3=_n('view')
_rz(z,aL3,'class',18,oD3,xC3,gg)
var tM3=_n('text')
_rz(z,tM3,'class',19,oD3,xC3,gg)
var eN3=_oz(z,20,oD3,xC3,gg)
_(tM3,eN3)
_(aL3,tM3)
var bO3=_oz(z,21,oD3,xC3,gg)
_(aL3,bO3)
_(oJ3,aL3)
var lK3=_v()
_(oJ3,lK3)
if(_oz(z,22,oD3,xC3,gg)){lK3.wxVkey=1
var oP3=_n('view')
_rz(z,oP3,'class',23,oD3,xC3,gg)
var xQ3=_oz(z,24,oD3,xC3,gg)
_(oP3,xQ3)
_(lK3,oP3)
}
lK3.wxXCkey=1
_(oH3,oJ3)
_(hG3,oH3)
var oR3=_n('view')
_rz(z,oR3,'class',25,oD3,xC3,gg)
var fS3=_n('view')
_rz(z,fS3,'class',26,oD3,xC3,gg)
var cT3=_n('view')
_rz(z,cT3,'class',27,oD3,xC3,gg)
var hU3=_oz(z,28,oD3,xC3,gg)
_(cT3,hU3)
_(fS3,cT3)
var oV3=_n('view')
_rz(z,oV3,'class',29,oD3,xC3,gg)
var cW3=_oz(z,30,oD3,xC3,gg)
_(oV3,cW3)
var oX3=_n('text')
_rz(z,oX3,'class',31,oD3,xC3,gg)
var lY3=_oz(z,32,oD3,xC3,gg)
_(oX3,lY3)
_(oV3,oX3)
var aZ3=_oz(z,33,oD3,xC3,gg)
_(oV3,aZ3)
_(fS3,oV3)
var t13=_n('view')
_rz(z,t13,'class',34,oD3,xC3,gg)
var e23=_oz(z,35,oD3,xC3,gg)
_(t13,e23)
_(fS3,t13)
_(oR3,fS3)
var b33=_n('view')
_rz(z,b33,'class',36,oD3,xC3,gg)
var x53=_mz(z,'view',['catch:tap',37,'class',1,'data-index',2],[],oD3,xC3,gg)
var o63=_n('text')
_rz(z,o63,'class',40,oD3,xC3,gg)
var f73=_oz(z,41,oD3,xC3,gg)
_(o63,f73)
_(x53,o63)
_(b33,x53)
var c83=_mz(z,'view',['catch:tap',42,'class',1,'data-index',2],[],oD3,xC3,gg)
var o03=_n('text')
_rz(z,o03,'class',45,oD3,xC3,gg)
var cA4=_oz(z,46,oD3,xC3,gg)
_(o03,cA4)
_(c83,o03)
var h93=_v()
_(c83,h93)
if(_oz(z,47,oD3,xC3,gg)){h93.wxVkey=1
var oB4=_n('text')
_rz(z,oB4,'class',48,oD3,xC3,gg)
var lC4=_oz(z,49,oD3,xC3,gg)
_(oB4,lC4)
_(h93,oB4)
}
h93.wxXCkey=1
_(b33,c83)
var o43=_v()
_(b33,o43)
if(_oz(z,50,oD3,xC3,gg)){o43.wxVkey=1
var aD4=_mz(z,'view',['catch:tap',51,'class',1,'data-index',2],[],oD3,xC3,gg)
var tE4=_n('text')
_rz(z,tE4,'class',54,oD3,xC3,gg)
var eF4=_oz(z,55,oD3,xC3,gg)
_(tE4,eF4)
_(aD4,tE4)
_(o43,aD4)
}
o43.wxXCkey=1
_(oR3,b33)
_(hG3,oR3)
_(fE3,hG3)
return fE3
}
bA3.wxXCkey=2
_2z(z,8,oB3,e,s,gg,bA3,'item','index','sku')
_(t92,e02)
var bG4=_mz(z,'view',['catch:tap',56,'class',1],[],e,s,gg)
_(t92,bG4)
_(a82,t92)
_(l72,a82)
}
l72.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/sku-switch/index.wxml'] = [$gwx29_XC_17, './pages/search/components/sku-switch/index.wxml'];else __wxAppCode__['pages/search/components/sku-switch/index.wxml'] = $gwx29_XC_17( './pages/search/components/sku-switch/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/search/components/sku-switch/index.wxss'] = setCssToHead([".",[1],"sku-switch{position:fixed;top:0;left:0;width:100%;height:100%;z-index:302;background-color:rgba(0,0,0,.5)}\n.",[1],"sku-switch .",[1],"switch-wrap{position:absolute;top:10%;width:100%}\n@media (max-width:374px){.",[1],"sku-switch .",[1],"switch-wrap{-webkit-transform:scale(.9);transform:scale(.9);top:5%}\n}.",[1],"sku-switch .",[1],"switch-main{height:438px}\n.",[1],"sku-switch .",[1],"switch-card{position:absolute;left:50%;width:300px;margin-left:-150px;border-radius:10px;overflow:hidden;box-shadow:0 4px 8px 0 rgba(0,0,0,.1);transition:-webkit-transform .45s;transition:transform .45s;transition:transform .45s,-webkit-transform .45s}\n.",[1],"sku-switch .",[1],"switch-card:first-child{z-index:9}\n.",[1],"sku-switch .",[1],"switch-card:nth-child(2){-webkit-transform:translateX(40px) scale(.8) translateZ(0);transform:translateX(40px) scale(.8) translateZ(0);z-index:8}\n.",[1],"sku-switch .",[1],"switch-card:nth-child(3){-webkit-transform:translateX(80px) scale(.6) translateZ(0);transform:translateX(80px) scale(.6) translateZ(0);z-index:7}\n.",[1],"sku-switch .",[1],"switch-card:nth-child(2):before,.",[1],"sku-switch .",[1],"switch-card:nth-child(3):before,.",[1],"sku-switch .",[1],"switch-card:nth-child(4):before{content:\x22\x22;position:absolute;top:0;left:0;z-index:3;display:block;width:100%;height:100%;background-color:#000;opacity:.05}\n.",[1],"sku-switch .",[1],"switch-card:nth-child(n+4){display:none}\n.",[1],"sku-switch.",[1],"animate-left .",[1],"switch-card:first-child{-webkit-transform:translate3d(-150%,0,0);transform:translate3d(-150%,0,0)}\n.",[1],"sku-switch.",[1],"animate-left .",[1],"switch-card:nth-child(2){-webkit-transform:translateX(0) scale(1) translateZ(0);transform:translateX(0) scale(1) translateZ(0)}\n.",[1],"sku-switch.",[1],"animate-left .",[1],"switch-card:nth-child(3){-webkit-transform:translateX(40px) scale(.8) translateZ(0);transform:translateX(40px) scale(.8) translateZ(0)}\n.",[1],"sku-switch.",[1],"animate-left .",[1],"switch-card:nth-child(4){display:block;-webkit-transform:translateX(80px) scale(.6) translateZ(0);transform:translateX(80px) scale(.6) translateZ(0)}\n.",[1],"sku-switch.",[1],"animate-right .",[1],"switch-card:first-child{-webkit-transform:translate3d(-150%,0,0);transform:translate3d(-150%,0,0);transition:none}\n.",[1],"sku-switch .",[1],"switch-img{position:relative;width:300px;height:300px;background-color:#f5f5f5}\n.",[1],"sku-switch .",[1],"switch-img .",[1],"img{width:100%;height:100%}\n.",[1],"sku-switch .",[1],"switch-img .",[1],"tips{position:absolute;bottom:0;left:0;right:0;text-align:right}\n.",[1],"sku-switch .",[1],"switch-img .",[1],"page{display:inline-block;margin:0 5px 5px 0;padding:0 10px;height:21px;line-height:21px;background-color:rgba(0,0,0,.5);color:#fff;font-size:10px;border-radius:11px;letter-spacing:1px}\n.",[1],"sku-switch .",[1],"switch-img .",[1],"big{font-size:12px}\n.",[1],"sku-switch .",[1],"switch-img .",[1],"empty{background-color:rgba(0,0,0,.5);color:#fff;text-align:center;font-size:12px;line-height:22px}\n.",[1],"sku-switch .",[1],"switch-area{background-color:#fff;padding:10px 15px}\n.",[1],"sku-switch .",[1],"switch-info{font-size:14px;color:#333;height:24px;line-height:24px;overflow:hidden}\n.",[1],"sku-switch .",[1],"switch-info .",[1],"color{max-width:80px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;display:inline-block;vertical-align:top}\n.",[1],"sku-switch .",[1],"switch-info .",[1],"price{color:#f2270c;font-size:10px;line-height:28px;display:inline-block;vertical-align:top}\n.",[1],"sku-switch .",[1],"switch-info .",[1],"price .",[1],"int{display:inline-block;font-size:16px;line-height:24px}\n.",[1],"sku-switch .",[1],"switch-info .",[1],"shop{float:right;display:inline-block;vertical-align:top}\n.",[1],"sku-switch .",[1],"switch-ctrl{display:-webkit-flex;display:flex;margin:20px 0 15px}\n.",[1],"sku-switch .",[1],"switch-btn{display:block;-webkit-flex:1;flex:1;text-align:center;font-size:12px;color:#999}\n.",[1],"sku-switch .",[1],"switch-btn:before{content:\x22\x22;display:inline-block;height:36px;width:36px;background-repeat:no-repeat;background-position:50%;background-size:100%}\n.",[1],"sku-switch .",[1],"switch-btn .",[1],"text{display:block}\n.",[1],"sku-switch .",[1],"switch-btn .",[1],"cart-bubble{position:absolute;top:-8px;left:60%;padding:0 5px;height:14px;line-height:14px;font-size:10px;color:#fff;background-image:-webkit-gradient(linear,left top,right top,from(#f2270c),to(#ff9574));background-image:-webkit-linear-gradient(left,#f2270c,#ff9574);background-image:linear-gradient(90deg,#f2270c,#ff9574);border-radius:7px 7px 7px 0}\n.",[1],"sku-switch .",[1],"switch-btn.",[1],"favorite:before{background-image:url(https://img11.360buyimg.com/jdphoto/s72x72_jfs/t1/48668/37/2090/2411/5cff660eE42c80e9c/8d68e8b3dd81f91e.png)}\n.",[1],"sku-switch .",[1],"switch-btn.",[1],"favorite.",[1],"active:before{background-image:url(https://img11.360buyimg.com/jdphoto/s72x72_jfs/t1/84348/35/1652/2654/5cff660eEb3a6f9dd/5f2ab7ff259f2f4e.png)}\n.",[1],"sku-switch .",[1],"switch-btn.",[1],"cart{position:relative}\n.",[1],"sku-switch .",[1],"switch-btn.",[1],"cart:before{background-image:url(https://img11.360buyimg.com/jdphoto/s72x72_jfs/t1/36463/11/11922/2630/5cff660eEae987783/6ebed0cb2b6a6a03.png)}\n.",[1],"sku-switch .",[1],"switch-btn.",[1],"cart.",[1],"active:before{background-image:url(https://img11.360buyimg.com/jdphoto/s72x72_jfs/t1/35231/17/11983/2725/5cff660dE6b9b7542/a70f01c6d6761e62.png)}\n.",[1],"sku-switch .",[1],"switch-btn.",[1],"cart.",[1],"disabled:before{background-image:url(https://img11.360buyimg.com/jdphoto/s72x72_jfs/t1/62072/26/1694/2649/5cff660dE92ebbff7/d485b43847623d3c.png)}\n.",[1],"sku-switch .",[1],"switch-btn.",[1],"similar:before{background-image:url(https://img11.360buyimg.com/jdphoto/s72x72_jfs/t1/81196/31/1616/2497/5cff660eEf5efa25e/ffcdae934c027a73.png)}\n.",[1],"sku-switch .",[1],"switch-btn.",[1],"similar.",[1],"active:before{background-image:url(https://img11.360buyimg.com/jdphoto/s72x72_jfs/t1/82693/15/1670/2640/5cff660eEac286289/68ed56aeb94e3adf.png)}\n.",[1],"sku-switch .",[1],"switch-close{display:block;height:30px;width:30px;margin:15px auto 0;background:url(https://img11.360buyimg.com/jdphoto/s60x60_jfs/t1/80120/21/1644/1932/5cff660eEef24b20d/0cb3ec26cfe69755.png) 0 0 no-repeat;background-size:30px}\n",],undefined,{path:"./pages/search/components/sku-switch/index.wxss"});
}