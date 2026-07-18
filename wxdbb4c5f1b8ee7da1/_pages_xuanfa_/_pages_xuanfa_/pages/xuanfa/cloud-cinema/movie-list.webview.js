$gwx42_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx42_XC_14 || [];
function gz$gwx42_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx42_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx42_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx42_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onLoad'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([3,'movie-item'])
Z([3,'selectMovie'])
Z([a,[3,'movie-item '],[[2,'?:'],[[2,'==='],[[7],[3,'selectedId']],[[6],[[7],[3,'movie']],[3,'id']]],[1,'selected'],[1,'']]])
Z([3,'b_movie_tj01wyaj_mc'])
Z([[7],[3,'movie']])
Z([3,'b_movie_tj01wyaj_mv'])
Z([[6],[[7],[3,'movie']],[3,'id']])
Z([3,'{ movie_id: movie.id  }'])
Z([[2,'==='],[[7],[3,'selectedId']],[[6],[[7],[3,'movie']],[3,'id']]])
Z([3,'check-icon'])
Z([[7],[3,'checkIcon']])
Z([3,'poster'])
Z([[6],[[7],[3,'movie']],[3,'img']])
Z([3,'movie-info'])
Z([3,'movie-name-line line-ellipsis'])
Z([3,'movie-name'])
Z([a,[[6],[[7],[3,'movie']],[3,'nm']]])
Z([[6],[[7],[3,'movie']],[3,'haveDiscount']])
Z([3,'disCount'])
Z([3,'特惠'])
Z([3,'movie-desc'])
Z([3,'desc'])
Z([[6],[[7],[3,'movie']],[3,'descArr']])
Z([3,'index'])
Z([3,'desc line-ellipsis'])
Z([a,[[2,'||'],[[7],[3,'desc']],[1,'']]])
Z([3,'select-movie'])
Z([3,'search-block'])
Z([3,'input-search'])
Z([3,'search-icon'])
Z([[7],[3,'searchIcon']])
Z([3,'handleInput'])
Z([3,'请输入影片名称'])
Z([[2,'!'],[[7],[3,'isSearch']]])
Z([3,'tabs-block'])
Z([[7],[3,'tabs']])
Z(z[27])
Z([3,'toggleTab'])
Z([a,[[6],[[7],[3,'item']],[3,'enName']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'activeTab']],[[6],[[7],[3,'item']],[3,'id']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSearch']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'movie-list'])
Z([[2,'>'],[[6],[[7],[3,'movieList']],[3,'length']],[1,0]])
Z([[7],[3,'movieList']])
Z(z[27])
Z([[9],[[9],[[8],'movie',[[7],[3,'item']]],[[8],'selectedId',[[7],[3,'selectedId']]]],[[8],'checkIcon',[[7],[3,'checkIcon']]]])
Z(z[4])
Z([3,'empty-container'])
Z([3,'empty-img'])
Z([3,'widthFix'])
Z([[7],[3,'noThingIcon']])
Z([[2,'==='],[[7],[3,'activeTab']],[1,0]])
Z([3,'empty-desc'])
Z([3,'暂无正在热映影片'])
Z(z[57])
Z([3,'暂无即将上映影片'])
Z([[7],[3,'isSearch']])
Z([3,'searched-movie-list'])
Z([[2,'>'],[[6],[[7],[3,'searchedMovieList']],[3,'length']],[1,0]])
Z([[7],[3,'searchedMovieList']])
Z(z[27])
Z(z[50])
Z(z[4])
Z(z[52])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[57])
Z([3,'暂无相关影片，换个影片试试吧'])
})(__WXML_GLOBAL__.ops_cached.$gwx42_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx42_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx42_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx42_XC_14=true;
var x=['./pages/xuanfa/cloud-cinema/movie-list.wxml','/footer.wxml'];d_[x[0]]={}
d_[x[0]]["movie-item"]=function(e,s,r,gg){
var z=gz$gwx42_XC_14_1()
var b=x[0]+':movie-item'
r.wxVkey=b
gg.f=$gdc(f_["./pages/xuanfa/cloud-cinema/movie-list.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',5,'class',1,'data-bid',2,'data-movie',3,'data-view_bid',4,'data-view_key',5,'data-view_lab',6],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,12,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(xC,oD)
}
var fE=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(oB,fE)
var cF=_n('view')
_rz(z,cF,'class',17,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',18,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',19,e,s,gg)
var oJ=_oz(z,20,e,s,gg)
_(cI,oJ)
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,21,e,s,gg)){oH.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',22,e,s,gg)
var aL=_oz(z,23,e,s,gg)
_(lK,aL)
_(oH,lK)
}
oH.wxXCkey=1
_(cF,hG)
var tM=_n('view')
_rz(z,tM,'class',24,e,s,gg)
var eN=_v()
_(tM,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_n('view')
_rz(z,cT,'class',28,xQ,oP,gg)
var hU=_oz(z,29,xQ,oP,gg)
_(cT,hU)
_(oR,cT)
return oR
}
eN.wxXCkey=2
_2z(z,26,bO,e,s,gg,eN,'desc','index','index')
_(cF,tM)
_(oB,cF)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx42_XC_14_1()
var xQNB=e_[x[0]].j
var oRNB=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,oRNB)
var fSNB=_n('view')
_rz(z,fSNB,'class',30,e,s,gg)
var oVNB=_n('view')
_rz(z,oVNB,'class',31,e,s,gg)
var cWNB=_n('view')
_rz(z,cWNB,'class',32,e,s,gg)
var oXNB=_mz(z,'image',['class',33,'src',1],[],e,s,gg)
_(cWNB,oXNB)
var lYNB=_mz(z,'input',['bind:input',35,'placeholder',1],[],e,s,gg)
_(cWNB,lYNB)
_(oVNB,cWNB)
_(fSNB,oVNB)
var cTNB=_v()
_(fSNB,cTNB)
if(_oz(z,37,e,s,gg)){cTNB.wxVkey=1
var aZNB=_n('view')
_rz(z,aZNB,'class',38,e,s,gg)
var t1NB=_v()
_(aZNB,t1NB)
var e2NB=function(o4NB,b3NB,x5NB,gg){
var f7NB=_mz(z,'view',['bind:tap',41,'class',1,'data-id',2],[],o4NB,b3NB,gg)
var c8NB=_oz(z,44,o4NB,b3NB,gg)
_(f7NB,c8NB)
_(x5NB,f7NB)
return x5NB
}
t1NB.wxXCkey=2
_2z(z,39,e2NB,e,s,gg,t1NB,'item','index','index')
_(cTNB,aZNB)
}
var hUNB=_v()
_(fSNB,hUNB)
if(_oz(z,45,e,s,gg)){hUNB.wxVkey=1
var h9NB=_n('view')
_rz(z,h9NB,'class',46,e,s,gg)
var o0NB=_v()
_(h9NB,o0NB)
if(_oz(z,47,e,s,gg)){o0NB.wxVkey=1
var cAOB=_n('view')
var oBOB=_v()
_(cAOB,oBOB)
var lCOB=function(tEOB,aDOB,eFOB,gg){
var oHOB=_v()
_(eFOB,oHOB)
var xIOB=_oz(z,51,tEOB,aDOB,gg)
var oJOB=_gd(x[0],xIOB,e_,d_)
if(oJOB){
var fKOB=_1z(z,50,tEOB,aDOB,gg) || {}
var cur_globalf=gg.f
oHOB.wxXCkey=3
oJOB(fKOB,fKOB,oHOB,gg)
gg.f=cur_globalf
}
else _w(xIOB,x[0],1,1525)
return eFOB
}
oBOB.wxXCkey=2
_2z(z,48,lCOB,e,s,gg,oBOB,'item','index','index')
_(o0NB,cAOB)
}
else{o0NB.wxVkey=2
var cLOB=_n('view')
_rz(z,cLOB,'class',52,e,s,gg)
var oNOB=_mz(z,'image',['class',53,'mode',1,'src',2],[],e,s,gg)
_(cLOB,oNOB)
var hMOB=_v()
_(cLOB,hMOB)
if(_oz(z,56,e,s,gg)){hMOB.wxVkey=1
var cOOB=_n('view')
_rz(z,cOOB,'class',57,e,s,gg)
var oPOB=_oz(z,58,e,s,gg)
_(cOOB,oPOB)
_(hMOB,cOOB)
}
else{hMOB.wxVkey=2
var lQOB=_n('view')
_rz(z,lQOB,'class',59,e,s,gg)
var aROB=_oz(z,60,e,s,gg)
_(lQOB,aROB)
_(hMOB,lQOB)
}
hMOB.wxXCkey=1
_(o0NB,cLOB)
}
o0NB.wxXCkey=1
_(hUNB,h9NB)
}
else if(_oz(z,61,e,s,gg)){hUNB.wxVkey=2
var tSOB=_n('view')
_rz(z,tSOB,'class',62,e,s,gg)
var eTOB=_v()
_(tSOB,eTOB)
if(_oz(z,63,e,s,gg)){eTOB.wxVkey=1
var bUOB=_n('view')
var oVOB=_v()
_(bUOB,oVOB)
var xWOB=function(fYOB,oXOB,cZOB,gg){
var o2OB=_v()
_(cZOB,o2OB)
var c3OB=_oz(z,67,fYOB,oXOB,gg)
var o4OB=_gd(x[0],c3OB,e_,d_)
if(o4OB){
var l5OB=_1z(z,66,fYOB,oXOB,gg) || {}
var cur_globalf=gg.f
o2OB.wxXCkey=3
o4OB(l5OB,l5OB,o2OB,gg)
gg.f=cur_globalf
}
else _w(c3OB,x[0],1,2053)
return cZOB
}
oVOB.wxXCkey=2
_2z(z,64,xWOB,e,s,gg,oVOB,'item','index','index')
_(eTOB,bUOB)
}
else{eTOB.wxVkey=2
var a6OB=_n('view')
_rz(z,a6OB,'class',68,e,s,gg)
var t7OB=_mz(z,'image',['class',69,'mode',1,'src',2],[],e,s,gg)
_(a6OB,t7OB)
var e8OB=_n('view')
_rz(z,e8OB,'class',72,e,s,gg)
var b9OB=_oz(z,73,e,s,gg)
_(e8OB,b9OB)
_(a6OB,e8OB)
_(eTOB,a6OB)
}
eTOB.wxXCkey=1
_(hUNB,tSOB)
}
cTNB.wxXCkey=1
hUNB.wxXCkey=1
_(r,fSNB)
_ic(x[1],e_,x[0],e,s,r,gg);
xQNB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx42_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx42_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/xuanfa/cloud-cinema/movie-list.wxml'] = [$gwx42_XC_14, './pages/xuanfa/cloud-cinema/movie-list.wxml'];else __wxAppCode__['pages/xuanfa/cloud-cinema/movie-list.wxml'] = $gwx42_XC_14( './pages/xuanfa/cloud-cinema/movie-list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/xuanfa/cloud-cinema/movie-list.wxss'] = setCssToHead([".",[1],"select-movie{background:#fff;min-height:100vh}\n.",[1],"select-movie .",[1],"search-block{background:#fff;box-sizing:border-box;padding:",[0,30],";position:fixed;top:0;width:100%;z-index:20}\n.",[1],"select-movie .",[1],"search-block .",[1],"input-search{-webkit-align-items:center;align-items:center;background:#f2f2f2;border-radius:",[0,43.5],";display:-webkit-flex;display:flex;height:",[0,70],"}\n.",[1],"select-movie .",[1],"search-block .",[1],"input-search .",[1],"search-icon{height:",[0,32],";margin-left:",[0,20],";width:",[0,32],"}\n.",[1],"select-movie .",[1],"search-block .",[1],"input-search wx-input{-webkit-flex:1;flex:1;margin:0 ",[0,16],"}\n.",[1],"select-movie .",[1],"tabs-block{background:#fff;border-bottom:",[0,1]," solid #f2f2f2;display:-webkit-flex;display:flex;height:",[0,88],";line-height:",[0,88],";position:fixed;top:",[0,128],";width:100%;z-index:10}\n.",[1],"select-movie .",[1],"tabs-block .",[1],"coming,.",[1],"select-movie .",[1],"tabs-block .",[1],"hot{color:#333;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;text-align:center;width:50%}\n.",[1],"select-movie .",[1],"tabs-block .",[1],"active{color:#f1303d;position:relative}\n.",[1],"select-movie .",[1],"tabs-block .",[1],"active::before{background:#f1303d;border-radius:",[0,6],";bottom:0;content:\x22\x22;height:",[0,6],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,40],"}\n.",[1],"select-movie .",[1],"movie-list,.",[1],"select-movie .",[1],"searched-movie-list{padding-top:",[0,228],";width:100%}\n.",[1],"select-movie .",[1],"movie-list .",[1],"movie-item,.",[1],"select-movie .",[1],"searched-movie-list .",[1],"movie-item{border:",[0,2]," solid transparent;border-radius:",[0,8],";height:",[0,180],";margin:",[0,15]," ",[0,20]," ",[0,30],";padding:",[0,15]," ",[0,10],";position:relative}\n.",[1],"select-movie .",[1],"movie-list .",[1],"movie-item .",[1],"check-icon,.",[1],"select-movie .",[1],"searched-movie-list .",[1],"movie-item .",[1],"check-icon{height:",[0,70],";position:absolute;right:",[0,-2],";top:",[0,-2],";width:",[0,70],"}\n.",[1],"select-movie .",[1],"movie-list .",[1],"movie-item .",[1],"poster,.",[1],"select-movie .",[1],"searched-movie-list .",[1],"movie-item .",[1],"poster{border:",[0,2]," solid #f6f6f6;border-radius:",[0,8],";height:",[0,180],";position:absolute;width:",[0,128],"}\n.",[1],"select-movie .",[1],"movie-list .",[1],"movie-item .",[1],"movie-info,.",[1],"select-movie .",[1],"searched-movie-list .",[1],"movie-item .",[1],"movie-info{-webkit-align-items:flex-start;align-items:flex-start;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;height:",[0,184],";margin-left:",[0,157],"}\n.",[1],"select-movie .",[1],"movie-list .",[1],"movie-item .",[1],"movie-info .",[1],"movie-name-line,.",[1],"select-movie .",[1],"searched-movie-list .",[1],"movie-item .",[1],"movie-info .",[1],"movie-name-line{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-bottom:",[0,26],"}\n.",[1],"select-movie .",[1],"movie-list .",[1],"movie-item .",[1],"movie-info .",[1],"movie-name-line .",[1],"movie-name,.",[1],"select-movie .",[1],"searched-movie-list .",[1],"movie-item .",[1],"movie-info .",[1],"movie-name-line .",[1],"movie-name{color:#333;font-family:PingFangSC-Medium;font-size:",[0,34],";font-weight:500;line-height:",[0,48],";width:100%}\n.",[1],"select-movie .",[1],"movie-list .",[1],"movie-item .",[1],"movie-info .",[1],"movie-name-line .",[1],"disCount,.",[1],"select-movie .",[1],"searched-movie-list .",[1],"movie-item .",[1],"movie-info .",[1],"movie-name-line .",[1],"disCount{border:",[0,1]," solid #eb0029;border-radius:",[0,4],";color:#eb0029;font-family:PingFangSC-Light;font-size:",[0,22],";font-weight:300;line-height:",[0,26],";margin-left:",[0,8],";padding:",[0,2]," ",[0,6]," 0}\n.",[1],"select-movie .",[1],"movie-list .",[1],"movie-item .",[1],"movie-info .",[1],"movie-desc,.",[1],"select-movie .",[1],"searched-movie-list .",[1],"movie-item .",[1],"movie-info .",[1],"movie-desc{-webkit-align-self:flex-end;align-self:flex-end;width:100%}\n.",[1],"select-movie .",[1],"movie-list .",[1],"movie-item .",[1],"movie-info .",[1],"movie-desc .",[1],"desc,.",[1],"select-movie .",[1],"searched-movie-list .",[1],"movie-item .",[1],"movie-info .",[1],"movie-desc .",[1],"desc{color:#666;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,30],";margin-bottom:",[0,10],"}\n.",[1],"select-movie .",[1],"movie-list .",[1],"movie-item .",[1],"movie-info .",[1],"movie-desc .",[1],"desc:last-child,.",[1],"select-movie .",[1],"searched-movie-list .",[1],"movie-item .",[1],"movie-info .",[1],"movie-desc .",[1],"desc:last-child{margin:0}\n.",[1],"select-movie .",[1],"movie-list .",[1],"selected,.",[1],"select-movie .",[1],"searched-movie-list .",[1],"selected{border:",[0,2]," solid #eb0029}\n.",[1],"select-movie .",[1],"searched-movie-list{padding-top:",[0,130],"}\n.",[1],"select-movie .",[1],"empty-container{text-align:center}\n.",[1],"select-movie .",[1],"empty-container .",[1],"empty-img{margin:",[0,280]," auto ",[0,28],";width:",[0,200],"}\n.",[1],"select-movie .",[1],"empty-container .",[1],"empty-desc{color:#666;font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400}\n.",[1],"select-movie .",[1],"line-ellipsis{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/xuanfa/cloud-cinema/movie-list.wxss:1:487)",{path:"./pages/xuanfa/cloud-cinema/movie-list.wxss"});
}