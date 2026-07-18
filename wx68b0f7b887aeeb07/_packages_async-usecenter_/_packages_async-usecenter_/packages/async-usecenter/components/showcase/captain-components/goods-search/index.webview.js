$gwx60_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_6 || [];
function gz$gwx60_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-position__view'])
Z([a,[3,'height: '],[[7],[3,'componentHeight']],[3,'px;']])
Z([a,[3,'search-position__wrap '],[[2,'?:'],[[7],[3,'isStartFixed']],[1,'search-position__wrap--fixed'],[1,'']]])
Z([a,[3,'top:'],[[7],[3,'stickyTop']],[3,'px; transition: linear top '],[[7],[3,'transitionTime']],[3,'ms;']])
Z([[7],[3,'isAlignLeft']])
Z([1,true])
Z([a,[3,'search-input__'],[[7],[3,'borderMethodStyle']]])
Z([a,[3,'background-color: '],[[7],[3,'borderStyleColor']],[3,';height: '],[[7],[3,'borderStyleHeight']],z[1][3]])
Z([[2,'?:'],[[7],[3,'scrollWords']],[1,''],[[2,'||'],[[6],[[7],[3,'hotSearchKeys']],[1,0]],[1,'搜索商品']]])
Z([[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'textAlignMethod']],[1,1]],[[7],[3,'scrollWords']]],[1,'margin-right: 200px'],[1,'']])
Z([a,z[1][1],z[1][2],[3,'px;padding: 5px 15px; background-color: '],[[7],[3,'searchBg']],[3,';']])
Z([[7],[3,'textColor']])
Z([[7],[3,'scrollWords']])
Z([3,'true'])
Z([3,'handleSwiperChange'])
Z(z[13])
Z([a,[3,'search-swipe '],[[2,'?:'],[[2,'==='],[[7],[3,'textAlignMethod']],[1,1]],[1,'is-align-center'],[1,'is-align-left']]])
Z([3,'1'])
Z([[7],[3,'scrollInterval']])
Z([a,[3,'top: '],[[2,'/'],[[2,'-'],[[7],[3,'componentHeight']],[1,36]],[1,2]],[3,'px']])
Z(z[13])
Z([[7],[3,'hotSearchKeys']])
Z([3,'*this'])
Z([3,'noop'])
Z([3,'search-swipe__item'])
Z([3,'content-item'])
Z([a,[3,'color: '],z[11]])
Z([a,[[7],[3,'item']]])
Z([[7],[3,'showScan']])
Z([3,'handleScanIconTap'])
Z([3,'scan_icon'])
Z(z[11])
Z([3,'scan'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_6=true;
var x=['./packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_6_1()
var lQB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var aRB=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var bUB=_mz(z,'a',['alignLeft',4,'disabled',1,'inputClass',2,'inputStyle',3,'placeholder',4,'searchIconStyle',5,'searchStyle',6,'textColor',7],[],e,s,gg)
_(aRB,bUB)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,12,e,s,gg)){tSB.wxVkey=1
var oVB=_mz(z,'swiper',['autoplay',13,'bindchange',1,'circular',2,'class',3,'displayMultipleItems',4,'interval',5,'style',6,'vertical',7],[],e,s,gg)
var xWB=_v()
_(oVB,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_mz(z,'swiper-item',['catch:touchmove',23,'class',1],[],cZB,fYB,gg)
var o4B=_mz(z,'view',['class',25,'style',1],[],cZB,fYB,gg)
var l5B=_oz(z,27,cZB,fYB,gg)
_(o4B,l5B)
_(c3B,o4B)
_(h1B,c3B)
return h1B
}
xWB.wxXCkey=2
_2z(z,21,oXB,e,s,gg,xWB,'item','index','*this')
_(tSB,oVB)
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,28,e,s,gg)){eTB.wxVkey=1
var a6B=_mz(z,'b',['catchtap',29,'class',1,'color',2,'name',3],[],e,s,gg)
_(eTB,a6B)
}
tSB.wxXCkey=1
eTB.wxXCkey=1
eTB.wxXCkey=3
_(lQB,aRB)
_(r,lQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml'] = [$gwx60_XC_6, './packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml'];else __wxAppCode__['packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml'] = $gwx60_XC_6( './packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxss'] = setCssToHead([".",[1],"search-view{position:relative}\n.",[1],"search-position__view{position:relative;width:100vw}\n.",[1],"search-position__wrap{width:100vw;transition:top .3s linear}\n.",[1],"search-position__wrap--fixed{position:fixed;left:0;z-index:110}\n.",[1],"search-input__rect{border-radius:",[0,4],"!important}\n.",[1],"search-input__circle{border-radius:",[0,40],"!important}\n.",[1],"goods-search-wrap{position:relative}\n.",[1],"search-swipe{position:absolute;left:0;right:0;height:36px;z-index:2}\n.",[1],"search-swipe .",[1],"search-swipe__item{display:flex;align-items:center;font-size:14px;color:#9b9b9b}\n.",[1],"search-swipe .",[1],"search-swipe__item .",[1],"content-item{padding-left:50px}\n.",[1],"search-swipe.",[1],"is-align-center .",[1],"search-swipe__item{justify-content:center}\n.",[1],"search-swipe.",[1],"is-align-center .",[1],"search-swipe__item .",[1],"content-item{min-width:210px;padding-left:30px;text-align:center}\n.",[1],"scan_icon{position:absolute;font-size:18px;right:18px;padding:0 8px;top:50%;margin-top:-8px;z-index:2}\n",],undefined,{path:"./packages/async-usecenter/components/showcase/captain-components/goods-search/index.wxss"});
}