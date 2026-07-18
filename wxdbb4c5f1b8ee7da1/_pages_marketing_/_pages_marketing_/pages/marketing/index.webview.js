$gwx45_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_0 || [];
function gz$gwx45_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'market-container'])
Z([a,[3,'background-color: '],[[6],[[7],[3,'marketData']],[3,'bgColor']]])
Z([[10],[[7],[3,'marketData']]])
Z([3,'poster'])
Z([3,'onVideoPlay'])
Z([3,'90'])
Z([3,'marketvideo'])
Z([[7],[3,'marketData']])
Z([3,'1'])
Z([3,'true'])
Z(z[6])
Z([[9],[[8],'video',[[6],[[7],[3,'marketData']],[3,'video']]],[[8],'videoBg',[[6],[[7],[3,'marketData']],[3,'videoBgImg']]]])
Z([[9],[[10],[[7],[3,'marketData']]],[[8],'numArr',[[7],[3,'numArr']]]])
Z([3,'wishScroll'])
Z(z[4])
Z([[6],[[7],[3,'marketData']],[3,'showModules']])
Z([3,'contentModule'])
Z(z[7])
Z([[6],[[7],[3,'marketData']],[3,'gifUrl']])
Z([3,'onGifDone'])
Z(z[18])
Z([3,'placeholder2'])
Z([[2,'=='],[[7],[3,'status']],[1,'03']])
Z([3,'initData'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'status']],[1,'01']],[1,1],[1,2]])
Z([[2,'||'],[[2,'=='],[[7],[3,'status']],[1,'01']],[[2,'=='],[[7],[3,'status']],[1,'02']]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_0=true;
var x=['./pages/marketing/index.wxml','./../../components/market/_poster.wxml','./../../components/market/_wish.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_0_1()
var oB=e_[x[0]].i
var xC=e_[x[0]].j
_ai(oB,x[1],e_,x[0],1,1)
_ai(oB,x[2],e_,x[0],1,55)
var oD=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cF=_v()
_(oD,cF)
var hG=_oz(z,3,e,s,gg)
var oH=_gd(x[0],hG,e_,d_)
if(oH){
var cI=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[0],1,199)
var oJ=_mz(z,'playVideo',['bind:videoplay',4,'direction',1,'id',2,'marketData',3,'region',4,'showFullBtn',5,'type',6,'videoData',7],[],e,s,gg)
_(oD,oJ)
var lK=_v()
_(oD,lK)
var aL=_oz(z,13,e,s,gg)
var tM=_gd(x[0],aL,e_,d_)
if(tM){
var eN=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[0],1,476)
var bO=_mz(z,'contentModule',['bind:videoplay',14,'contentModule',1,'id',2,'marketData',3],[],e,s,gg)
_(oD,bO)
var fE=_v()
_(oD,fE)
if(_oz(z,18,e,s,gg)){fE.wxVkey=1
var oP=_mz(z,'preGif',['bind:gifdone',19,'gifUrl',1],[],e,s,gg)
_(fE,oP)
}
var xQ=_n('view')
_rz(z,xQ,'class',21,e,s,gg)
_(oD,xQ)
fE.wxXCkey=1
fE.wxXCkey=3
_(r,oD)
var oR=_n('loading')
_rz(z,oR,'visible',22,e,s,gg)
_(r,oR)
var fS=_mz(z,'exception',['bindrefresh',23,'type',1,'visible',2],[],e,s,gg)
_(r,fS)
_ic(x[3],e_,x[0],e,s,r,gg);
oB.pop()
oB.pop()
xC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/index.wxml'] = [$gwx45_XC_0, './pages/marketing/index.wxml'];else __wxAppCode__['pages/marketing/index.wxml'] = $gwx45_XC_0( './pages/marketing/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/marketing/index.wxss'] = setCssToHead([".",[1],"poster-wrap{overflow:hidden;position:relative;width:100%}\n.",[1],"poster-wrap .",[1],"gif-img,.",[1],"poster-wrap .",[1],"poster-img{display:block;width:100%}\n.",[1],"poster-wrap .",[1],"gif-img{left:0;position:absolute;top:0}\n.",[1],"angle .",[1],"angle-btn{background-color:rgba(0,0,0,.5);border-radius:",[0,28],";height:",[0,57],";overflow:hidden;width:",[0,155],"}\n.",[1],"angle .",[1],"angle-btn.",[1],"wish-btn{position:absolute;right:",[0,191],";top:",[0,26],"}\n.",[1],"angle .",[1],"angle-btn.",[1],"wish-btn .",[1],"wish-icon{height:",[0,31],";left:",[0,26],";position:absolute;top:",[0,12],";width:",[0,37],"}\n.",[1],"angle .",[1],"angle-btn.",[1],"share-btn{position:absolute;right:",[0,24],";top:",[0,26],"}\n.",[1],"angle .",[1],"angle-btn.",[1],"share-btn .",[1],"share-icon{height:",[0,34],";left:",[0,22],";position:absolute;top:",[0,10],";width:",[0,34],"}\n.",[1],"angle .",[1],"share-content{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,58],";-webkit-justify-content:center;justify-content:center;margin-right:",[0,24],";position:relative}\n.",[1],"angle .",[1],"share-content .",[1],"txt{color:#e1e1e1;font-family:PingFang SC;font-size:",[0,24],";font-weight:400;line-height:",[0,24],"}\n.",[1],"angle .",[1],"share-content .",[1],"num{color:#e1e1e1;font-family:PingFang SC;font-size:",[0,14],";font-weight:400;margin-top:",[0,8],"}\n.",[1],"angle .",[1],"share-content .",[1],"share-mask{background:0 0!important;bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"wish-box{bottom:",[0,-2],";height:",[0,202],";left:0;position:fixed;right:0;z-index:10}\n.",[1],"wish-box .",[1],"gradient{background:linear-gradient(0deg,rgba(0,0,0,.7) 70%,transparent);height:",[0,202],";width:",[0,750],"}\n.",[1],"wish-box .",[1],"wish-info{-webkit-align-items:center;align-items:center;bottom:",[0,60],";display:-webkit-flex;display:flex;height:30px;-webkit-justify-content:center;justify-content:center;left:",[0,32],";overflow:hidden;position:absolute}\n.",[1],"wish-box .",[1],"wish-info .",[1],"scroll-box{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:30px}\n.",[1],"wish-box .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item .",[1],"scroll-item-num{color:#ffad1f;font-family:PingFang SC;font-size:26px;font-weight:600;height:30px;line-height:30px;text-align:center;white-space:nowrap}\n.",[1],"wish-box .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-0{-webkit-animation:rolling0 0s forwards;animation:rolling0 0s forwards}\n.",[1],"wish-box .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-1{-webkit-animation:rolling1 1s forwards;animation:rolling1 1s forwards}\n.",[1],"wish-box .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-2{-webkit-animation:rolling2 1s forwards;animation:rolling2 1s forwards}\n.",[1],"wish-box .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-3{-webkit-animation:rolling3 1s forwards;animation:rolling3 1s forwards}\n.",[1],"wish-box .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-4{-webkit-animation:rolling4 1s forwards;animation:rolling4 1s forwards}\n.",[1],"wish-box .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-5{-webkit-animation:rolling5 1s forwards;animation:rolling5 1s forwards}\n.",[1],"wish-box .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-6{-webkit-animation:rolling6 1s forwards;animation:rolling6 1s forwards}\n.",[1],"wish-box .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-7{-webkit-animation:rolling7 1s forwards;animation:rolling7 1s forwards}\n.",[1],"wish-box .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-8{-webkit-animation:rolling8 1.5s forwards;animation:rolling8 1.5s forwards}\n.",[1],"wish-box .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-9{-webkit-animation:rolling9 1.5s forwards;animation:rolling9 1.5s forwards}\n.",[1],"wish-box .",[1],"wish-info .",[1],"wish-txt{color:#e1e1e1;display:inline-block;font-family:PingFang SC;font-size:",[0,24],";font-weight:400;line-height:",[0,60],";margin-left:",[0,9],"}\n.",[1],"wish-box .",[1],"custom-btn,.",[1],"wish-box .",[1],"wish-icon{bottom:",[0,44],";height:",[0,92],";position:absolute;right:",[0,32],";width:",[0,380],"}\n.",[1],"wish-box .",[1],"custom-btn{background:#eb334b;border-radius:",[0,46],";overflow:hidden}\n.",[1],"wish-box .",[1],"custom-btn-light{-webkit-animation:light 1s ease-in-out infinite;animation:light 1s ease-in-out infinite;background:linear-gradient(90deg,rgba(235,51,75,0),#ff8f58 50%,rgba(235,51,75,0));height:100%;left:0;opacity:.6;position:absolute;top:0;width:",[0,313],";z-index:1}\n.",[1],"wish-box .",[1],"custom-btn-content{-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex;font-family:PingFang SC;font-size:",[0,40],";font-weight:400;height:",[0,92],";-webkit-justify-content:center;justify-content:center;left:0;position:absolute;top:0;width:",[0,380],";z-index:2}\n.",[1],"wish-box .",[1],"custom-btn-content .",[1],"heart-icon{height:",[0,33],";margin-right:",[0,17],";width:",[0,39],"}\n.",[1],"btn-box{display:block;position:relative;width:",[0,750],"}\n@-webkit-keyframes breath{0%{-webkit-transform:scale(1);transform:scale(1)}\n50%{-webkit-transform:scale(.85);transform:scale(.85)}\n100%{-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes breath{0%{-webkit-transform:scale(1);transform:scale(1)}\n50%{-webkit-transform:scale(.85);transform:scale(.85)}\n100%{-webkit-transform:scale(1);transform:scale(1)}\n}.",[1],"wish-scroll{bottom:0;height:",[0,196],";position:fixed;width:100%;z-index:10}\n.",[1],"wish-scroll .",[1],"top-shadow{background:linear-gradient(0deg,#000,transparent);height:",[0,117],"}\n.",[1],"wish-scroll .",[1],"bottom-shadow{background:linear-gradient(180deg,#000,transparent);height:",[0,79],"}\n.",[1],"wish-scroll .",[1],"wish-info{-webkit-align-items:center;align-items:center;bottom:",[0,87],";display:-webkit-flex;display:flex;height:30px;-webkit-justify-content:center;justify-content:center;left:",[0,32],";overflow:hidden;position:absolute}\n.",[1],"wish-scroll .",[1],"wish-info .",[1],"scroll-box{display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:30px}\n.",[1],"wish-scroll .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item .",[1],"scroll-item-num{color:#ffad1f;font-family:PingFang SC;font-size:26px;font-weight:600;height:30px;line-height:30px;text-align:center;white-space:nowrap}\n.",[1],"wish-scroll .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-0{-webkit-animation:rolling0 0s forwards;animation:rolling0 0s forwards}\n.",[1],"wish-scroll .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-1{-webkit-animation:rolling1 1s forwards;animation:rolling1 1s forwards}\n.",[1],"wish-scroll .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-2{-webkit-animation:rolling2 1s forwards;animation:rolling2 1s forwards}\n.",[1],"wish-scroll .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-3{-webkit-animation:rolling3 1s forwards;animation:rolling3 1s forwards}\n.",[1],"wish-scroll .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-4{-webkit-animation:rolling4 1s forwards;animation:rolling4 1s forwards}\n.",[1],"wish-scroll .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-5{-webkit-animation:rolling5 1s forwards;animation:rolling5 1s forwards}\n.",[1],"wish-scroll .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-6{-webkit-animation:rolling6 1s forwards;animation:rolling6 1s forwards}\n.",[1],"wish-scroll .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-7{-webkit-animation:rolling7 1s forwards;animation:rolling7 1s forwards}\n.",[1],"wish-scroll .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-8{-webkit-animation:rolling8 1.5s forwards;animation:rolling8 1.5s forwards}\n.",[1],"wish-scroll .",[1],"wish-info .",[1],"scroll-box .",[1],"scroll-item.",[1],"ani-9{-webkit-animation:rolling9 1.5s forwards;animation:rolling9 1.5s forwards}\n.",[1],"wish-scroll .",[1],"wish-info .",[1],"wish-txt{color:#e1e1e1;display:inline-block;font-family:PingFang SC;font-size:",[0,24],";font-weight:400;line-height:",[0,60],";margin-left:",[0,9],"}\n.",[1],"wish-scroll .",[1],"custom-btn,.",[1],"wish-scroll .",[1],"wish-icon{bottom:",[0,71],";height:",[0,92],";position:absolute;right:",[0,32],";width:",[0,380],"}\n.",[1],"wish-scroll .",[1],"custom-btn{-webkit-animation:breath 1s infinite;animation:breath 1s infinite;background:#eb334b;border-radius:",[0,46],";overflow:hidden}\n.",[1],"wish-scroll .",[1],"custom-btn-content{-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex;font-family:PingFang SC;font-size:",[0,40],";font-weight:400;height:",[0,92],";-webkit-justify-content:center;justify-content:center;left:0;position:absolute;top:0;width:",[0,380],";z-index:2}\n.",[1],"wish-scroll .",[1],"custom-btn-content .",[1],"heart-icon{height:",[0,33],";margin-right:",[0,17],";width:",[0,39],"}\n@-webkit-keyframes btn-scale{0%{-webkit-transform:scale(.95);transform:scale(.95)}\n100%{-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes btn-scale{0%{-webkit-transform:scale(.95);transform:scale(.95)}\n100%{-webkit-transform:scale(1);transform:scale(1)}\n}.",[1],"ad-custom-button{background:#fff;border-radius:",[0,16]," ",[0,16]," 0 0;bottom:0;height:",[0,188],";left:0;position:fixed;right:0;z-index:10}\n.",[1],"ad-custom-button .",[1],"ad-custom-title{-webkit-animation:btn-scale .5s linear infinite alternate;animation:btn-scale .5s linear infinite alternate;background-image:linear-gradient(90deg,#fb3333,#ff5269);border-radius:",[0,44],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;height:",[0,88],";letter-spacing:1px;line-height:",[0,88],";margin:",[0,18]," auto;overflow:hidden;text-align:center;text-overflow:ellipsis;white-space:no-wrap;width:",[0,702],"}\n@-webkit-keyframes light{0%{left:0}\n10%{left:",[0,38],"}\n20%{left:",[0,76],"}\n30%{left:",[0,114],"}\n40%{left:",[0,152],"}\n50%{left:",[0,190],"}\n60%{left:",[0,228],"}\n70%{left:",[0,266],"}\n80%{left:",[0,304],"}\n90%{left:",[0,342],"}\n100%{left:",[0,380],"}\n}@keyframes light{0%{left:0}\n10%{left:",[0,38],"}\n20%{left:",[0,76],"}\n30%{left:",[0,114],"}\n40%{left:",[0,152],"}\n50%{left:",[0,190],"}\n60%{left:",[0,228],"}\n70%{left:",[0,266],"}\n80%{left:",[0,304],"}\n90%{left:",[0,342],"}\n100%{left:",[0,380],"}\n}@-webkit-keyframes rolling0{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(0);transform:translateY(0)}\n}@keyframes rolling0{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(0);transform:translateY(0)}\n}@-webkit-keyframes rolling1{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-30px);transform:translateY(-30px)}\n}@keyframes rolling1{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-30px);transform:translateY(-30px)}\n}@-webkit-keyframes rolling2{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-60px);transform:translateY(-60px)}\n}@keyframes rolling2{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-60px);transform:translateY(-60px)}\n}@-webkit-keyframes rolling3{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-90px);transform:translateY(-90px)}\n}@keyframes rolling3{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-90px);transform:translateY(-90px)}\n}@-webkit-keyframes rolling4{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-120px);transform:translateY(-120px)}\n}@keyframes rolling4{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-120px);transform:translateY(-120px)}\n}@-webkit-keyframes rolling5{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-150px);transform:translateY(-150px)}\n}@keyframes rolling5{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-150px);transform:translateY(-150px)}\n}@-webkit-keyframes rolling6{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-180px);transform:translateY(-180px)}\n}@keyframes rolling6{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-180px);transform:translateY(-180px)}\n}@-webkit-keyframes rolling7{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-210px);transform:translateY(-210px)}\n}@keyframes rolling7{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-210px);transform:translateY(-210px)}\n}@-webkit-keyframes rolling8{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-240px);transform:translateY(-240px)}\n}@keyframes rolling8{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-240px);transform:translateY(-240px)}\n}@-webkit-keyframes rolling9{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-270px);transform:translateY(-270px)}\n}@keyframes rolling9{0%{-webkit-transform:translateY(0);transform:translateY(0)}\n100%{-webkit-transform:translateY(-270px);transform:translateY(-270px)}\n}.",[1],"market-container .",[1],"placeholder2{height:",[0,200],";width:100%}\n",],undefined,{path:"./pages/marketing/index.wxss"});
}