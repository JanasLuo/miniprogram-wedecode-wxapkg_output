$gwx46_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_75 || [];
function gz$gwx46_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'carouselList']],[[2,'>'],[[6],[[7],[3,'carouselList']],[3,'length']],[1,2]]])
Z([3,'home-nav'])
Z([a,[3,'home-nav-title '],[[2,'?:'],[[7],[3,'isHideTitleIcon']],[1,''],[1,'show-title-icon']]])
Z([1,true])
Z([3,'changeSwiper'])
Z([3,'swiper-container'])
Z([3,'easeOutCubic'])
Z([3,'2000'])
Z([3,'60rpx'])
Z([[7],[3,'carouselList']])
Z([3,'id'])
Z([3,'nav-carouse'])
Z([a,[3,'nav-carouse-container '],[[2,'?:'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'!='],[[2,'-'],[[7],[3,'current']],[1,1]],[[7],[3,'index']]],[[2,'!='],[[7],[3,'current']],[[7],[3,'index']]]],[[2,'!='],[[2,'+'],[[7],[3,'current']],[1,1]],[[7],[3,'index']]]],[[2,'==='],[[2,'+'],[[7],[3,'current']],[1,1]],[[7],[3,'index']]]],[1,'nav-carouse-hide'],[1,'']],[3,' '],[[2,'?:'],[[2,'||'],[[2,'==='],[[2,'-'],[[7],[3,'current']],[1,1]],[[7],[3,'index']]],[[2,'&&'],[[2,'==='],[[7],[3,'current']],[1,0]],[[2,'!='],[[7],[3,'current']],[[7],[3,'index']]]]],[1,'nav-carouse-fadeout'],[1,'']]])
Z([3,'avatar-img'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'avatarUrl']],[1,'https://p1.meituan.net/scarlett/471fb8111a3e91b39dbed87f2b5e29f42605.png']])
Z([3,'nav-text'])
Z([a,[[2,'+'],[[2,'+'],[[2,'+'],[[2,'||'],[[6],[[7],[3,'item']],[3,'nickName']],[1,'圈圈用户']],[1,' ']],[[6],[[7],[3,'item']],[3,'time']]],[[6],[[7],[3,'item']],[3,'actionDesc']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_75=true;
var x=['./pepper/pages/goodDetail/components/navCarouse/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_75_1()
var xUWC=_v()
_(r,xUWC)
if(_oz(z,0,e,s,gg)){xUWC.wxVkey=1
var oVWC=_n('view')
_rz(z,oVWC,'class',1,e,s,gg)
var fWWC=_n('view')
_rz(z,fWWC,'class',2,e,s,gg)
var cXWC=_mz(z,'swiper',['circular',-1,'vertical',-1,'autoplay',3,'bindchange',1,'class',2,'easingFunction',3,'interval',4,'previousMargin',5],[],e,s,gg)
var hYWC=_v()
_(cXWC,hYWC)
var oZWC=function(o2WC,c1WC,l3WC,gg){
var t5WC=_n('swiper-item')
_rz(z,t5WC,'class',11,o2WC,c1WC,gg)
var e6WC=_n('view')
_rz(z,e6WC,'class',12,o2WC,c1WC,gg)
var b7WC=_mz(z,'image',['class',13,'src',1],[],o2WC,c1WC,gg)
_(e6WC,b7WC)
var o8WC=_n('text')
_rz(z,o8WC,'class',15,o2WC,c1WC,gg)
var x9WC=_oz(z,16,o2WC,c1WC,gg)
_(o8WC,x9WC)
_(e6WC,o8WC)
_(t5WC,e6WC)
_(l3WC,t5WC)
return l3WC
}
hYWC.wxXCkey=4
_2z(z,9,oZWC,e,s,gg,hYWC,'item','index','id')
_(fWWC,cXWC)
_(oVWC,fWWC)
_(xUWC,oVWC)
}
xUWC.wxXCkey=1
xUWC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/goodDetail/components/navCarouse/index.wxml'] = [$gwx46_XC_75, './pepper/pages/goodDetail/components/navCarouse/index.wxml'];else __wxAppCode__['pepper/pages/goodDetail/components/navCarouse/index.wxml'] = $gwx46_XC_75( './pepper/pages/goodDetail/components/navCarouse/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pepper/pages/goodDetail/components/navCarouse/index.wxss'] = setCssToHead([".",[1],"home-nav{align-items:center;animation:fadein .3s .3s forwards;bottom:",[0,9],";display:flex;height:100%;opacity:0;overflow:hidden;position:absolute;text-overflow:ellipsis;white-space:nowrap;width:",[0,480],"}\n@keyframes fadein{from{opacity:0}\nto{opacity:1}\n}.",[1],"home-nav-title{display:flex;height:100%;justify-content:center;opacity:0;pointer-events:none;transition:opacity .3s;width:100%}\n.",[1],"nav-carouse{color:#181616;display:flex;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,40],"}\n.",[1],"nav-carouse,.",[1],"nav-carouse-container{align-items:center;height:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"nav-carouse-container{background:rgba(0,0,0,.3);border-radius:",[0,26],";box-sizing:border-box;display:inline-flex;height:",[0,52],";max-width:",[0,600],";opacity:1;padding:0 ",[0,8],"}\n.",[1],"nav-carouse-hide{opacity:0}\n.",[1],"swiper-container{height:",[0,124],";width:",[0,480],"}\n.",[1],"avatar-img{border:",[0,2]," solid transparent;border-radius:50%;box-sizing:border-box;flex-shrink:0;height:",[0,36],";margin-right:",[0,10],";width:",[0,36],"}\n.",[1],"nav-text{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;height:",[0,38],";letter-spacing:0;line-height:",[0,38],";max-width:",[0,480],";overflow:hidden;padding-right:",[0,10],";text-overflow:ellipsis;white-space:nowrap}\n.",[1],"show-title-icon{opacity:1}\n.",[1],"nav-carouse-fadeout{animation:fadeout .8s forwards}\n@keyframes fadeout{from{opacity:1}\nto{opacity:0}\n}",],undefined,{path:"./pepper/pages/goodDetail/components/navCarouse/index.wxss"});
}