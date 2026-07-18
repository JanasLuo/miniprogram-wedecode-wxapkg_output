$gwx83_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_1 || [];
function gz$gwx83_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'banner-container ^list-item'])
Z([3,'live-icon'])
Z([a,[3,'visibility: '],[[2,'?:'],[[7],[3,'showLiveIcon']],[1,'visible'],[1,'hidden']]])
Z([3,'onChange'])
Z([3,'swiper'])
Z([3,'400'])
Z([3,'3000'])
Z([[7],[3,'list']])
Z([3,'bannerId'])
Z([3,'swiper-item'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'bannerId']])
Z([[7],[3,'index']])
Z(z[11])
Z([a,[3,'swiper-item-container '],[[2,'?:'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[1,'swiper-item-container_active'],[1,'']]])
Z([[2,'!=='],[[7],[3,'current']],[[7],[3,'index']]])
Z([3,'swiper-item-cover'])
Z([3,'onTap'])
Z([3,'swiper-item-image'])
Z(z[10])
Z(z[12])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'indexImage']])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'bannerType']],[1,2]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,1]]])
Z([3,'thumbs-up-number-like'])
Z(z[21])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/anim/liveThumbAnimation_fb98dfef.png'])
Z([3,'thumbs-up-number-thumb'])
Z(z[21])
Z([3,'https://privatedomain.storage.jd.com/prod/miniprogram/assets/banner_icon_like_bda1d4ca.png'])
Z([3,'dot-list'])
Z(z[7])
Z(z[8])
Z([a,[3,'dot '],[[2,'?:'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[1,'select-dot'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_1=true;
var x=['./pages/jd_live/components/channel/banner/banner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_1_1()
var lY=_n('view')
_rz(z,lY,'class',0,e,s,gg)
var aZ=_mz(z,'div',['class',1,'style',1],[],e,s,gg)
_(lY,aZ)
var t1=_mz(z,'swiper',['autoplay',-1,'circular',-1,'bind:change',3,'class',1,'duration',2,'interval',3],[],e,s,gg)
var e2=_v()
_(t1,e2)
var b3=function(x5,o4,o6,gg){
var c8=_mz(z,'swiper-item',['class',9,'data-detail',1,'data-id',2,'data-position',3,'itemId',4],[],x5,o4,gg)
var h9=_n('view')
_rz(z,h9,'class',14,x5,o4,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,15,x5,o4,gg)){o0.wxVkey=1
var oBB=_n('div')
_rz(z,oBB,'class',16,x5,o4,gg)
_(o0,oBB)
}
var lCB=_mz(z,'image',['bind:tap',17,'class',1,'data-detail',2,'data-position',3,'mode',4,'src',5],[],x5,o4,gg)
_(h9,lCB)
var cAB=_v()
_(h9,cAB)
if(_oz(z,23,x5,o4,gg)){cAB.wxVkey=1
var aDB=_mz(z,'image',['class',24,'mode',1,'src',2],[],x5,o4,gg)
_(cAB,aDB)
var tEB=_mz(z,'image',['class',27,'mode',1,'src',2],[],x5,o4,gg)
_(cAB,tEB)
}
o0.wxXCkey=1
cAB.wxXCkey=1
_(c8,h9)
_(o6,c8)
return o6
}
e2.wxXCkey=2
_2z(z,7,b3,e,s,gg,e2,'item','index','bannerId')
_(lY,t1)
var eFB=_n('view')
_rz(z,eFB,'class',30,e,s,gg)
var bGB=_v()
_(eFB,bGB)
var oHB=function(oJB,xIB,fKB,gg){
var hMB=_n('view')
_rz(z,hMB,'class',33,oJB,xIB,gg)
_(fKB,hMB)
return fKB
}
bGB.wxXCkey=2
_2z(z,31,oHB,e,s,gg,bGB,'item','index','bannerId')
_(lY,eFB)
_(r,lY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/channel/banner/banner.wxml'] = [$gwx83_XC_1, './pages/jd_live/components/channel/banner/banner.wxml'];else __wxAppCode__['pages/jd_live/components/channel/banner/banner.wxml'] = $gwx83_XC_1( './pages/jd_live/components/channel/banner/banner.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/jd_live/components/channel/banner/banner.wxss'] = setCssToHead([".",[1],"banner-container{position:relative;z-index:9}\n.",[1],"live-icon{position:absolute;left:",[0,20],";top:",[0,36],";width:",[0,56],";height:",[0,56],";z-index:999;background:hsla(0,0%,100%,.9) url(https://privatedomain.storage.jd.com/prod/miniprogram/anim/bannerliveAnimation-no-bg_cbe434aa.png) 50%/cover no-repeat;border-radius:",[0,10],"}\n.",[1],"swiper{position:relative;width:",[0,750],";height:",[0,265],";text-align:center}\n.",[1],"swiper-item{position:relative;width:",[0,594],"!important;height:",[0,242],"!important;border-radius:",[0,20],"}\n.",[1],"swiper-item-container{width:",[0,534],"!important;height:100%;background:url(https://privatedomain.storage.jd.com/prod/miniprogram/assets/banner-empty_1cd66ff2.png) 50%/98% 98% no-repeat;border-radius:",[0,20],";-webkit-transform:scale(.8);transform:scale(.8);transition:-webkit-transform .5s;transition:transform .5s;transition:transform .5s,-webkit-transform .5s}\n.",[1],"swiper-item-container_active{float:right;-webkit-transform:scale(1);transform:scale(1)}\n.",[1],"swiper-item-cover{position:absolute;left:0;top:0;width:100%;height:100%;background:rgba(0,0,0,.3);border-radius:",[0,20],";z-index:999}\n.",[1],"swiper-item-image{width:",[0,534],";height:",[0,242],";border-radius:",[0,20],";overflow:hidden}\n.",[1],"banner-info{position:absolute;bottom:",[0,26],";left:",[0,40],";transition:all .5s}\n.",[1],"live-title,.",[1],"live-username{color:#fff;display:block;max-width:",[0,330],";text-align:left;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"live-title{font-size:",[0,28],";font-weight:500}\n.",[1],"live-username{font-size:",[0,22],";font-size:200}\n.",[1],"thumbs-up-number-like{position:absolute;right:",[0,24],";bottom:",[0,84],";width:",[0,60],";height:",[0,180],"}\n.",[1],"thumbs-up-number-thumb{position:absolute;right:",[0,26],";bottom:",[0,26],";width:",[0,56],";height:",[0,56],"}\n.",[1],"dot-list{position:absolute;bottom:",[0,22],";left:50%;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"dot-list\x3e.",[1],"dot{display:inline-block;width:",[0,16],";height:",[0,6],";border-radius:",[0,3],";background:rgba(0,0,0,.2);margin-right:",[0,8],"}\n.",[1],"dot-list\x3e.",[1],"select-dot{background:#fff;width:",[0,24],";border-radius:",[0,3],"}\n",],undefined,{path:"./pages/jd_live/components/channel/banner/banner.wxss"});
}