$gwx50_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_4 || [];
function gz$gwx50_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'transformWallet']],[1,'ecny-wallet-front transform-wallet'],[1,'ecny-wallet-front']])
Z([3,'数字人民币钱包'])
Z([3,'showPassVerify'])
Z([3,'close-btn'])
Z([1,true])
Z([3,'bankIndex'])
Z([3,'bank'])
Z([[7],[3,'banklist']])
Z(z[5])
Z([3,'selectBank'])
Z([[2,'?:'],[[12],[[6],[[7],[3,'tools']],[3,'cardSelected']],[[5],[[5],[[7],[3,'selectedBankIndex']]],[[7],[3,'bankIndex']]]],[1,'wallet-item checked'],[1,'wallet-item']])
Z([[7],[3,'bankIndex']])
Z([3,'item-bank-info'])
Z([[12],[[6],[[7],[3,'tools']],[3,'getBankIcon']],[[5],[[7],[3,'bank']]]])
Z([a,[[6],[[7],[3,'bank']],[3,'name']],[[6],[[6],[[7],[3,'bank']],[3,'card_info']],[3,'name_ext']]])
Z([[2,'&&'],[[6],[[7],[3,'bank']],[3,'bottomlabels']],[[6],[[6],[[7],[3,'bank']],[3,'bottomlabels']],[3,'length']]])
Z([3,'item-discount-tag'])
Z([3,'labelIndex'])
Z([3,'label'])
Z([[12],[[6],[[7],[3,'tools']],[3,'getBottomLabels']],[[5],[[6],[[7],[3,'bank']],[3,'bottomlabels']]]])
Z(z[17])
Z([[2,'==='],[[6],[[7],[3,'label']],[3,'style']],[1,2]])
Z([a,[[6],[[7],[3,'label']],[3,'label_head']]])
Z([a,[[6],[[7],[3,'label']],[3,'content']]])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_4=true;
var x=['./finance-pay/pages/cashier/components/ecny-wallet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_4_1()
var oVB=_n('view')
_rz(z,oVB,'class',0,e,s,gg)
var xWB=_n('h1')
var oXB=_oz(z,1,e,s,gg)
_(xWB,oXB)
_(oVB,xWB)
var fYB=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
_(oVB,fYB)
var cZB=_n('scroll-view')
_rz(z,cZB,'scrollY',4,e,s,gg)
var h1B=_v()
_(cZB,h1B)
var o2B=function(o4B,c3B,l5B,gg){
var t7B=_mz(z,'view',['bindtap',9,'class',1,'data-index',2],[],o4B,c3B,gg)
var b9B=_n('view')
_rz(z,b9B,'class',12,o4B,c3B,gg)
var o0B=_n('image')
_rz(z,o0B,'src',13,o4B,c3B,gg)
_(b9B,o0B)
var xAC=_n('text')
var oBC=_oz(z,14,o4B,c3B,gg)
_(xAC,oBC)
_(b9B,xAC)
_(t7B,b9B)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,15,o4B,c3B,gg)){e8B.wxVkey=1
var fCC=_n('view')
_rz(z,fCC,'class',16,o4B,c3B,gg)
var cDC=_v()
_(fCC,cDC)
var hEC=function(cGC,oFC,oHC,gg){
var aJC=_n('view')
var tKC=_v()
_(aJC,tKC)
if(_oz(z,21,cGC,oFC,gg)){tKC.wxVkey=1
var eLC=_n('text')
var bMC=_oz(z,22,cGC,oFC,gg)
_(eLC,bMC)
_(tKC,eLC)
}
var oNC=_oz(z,23,cGC,oFC,gg)
_(aJC,oNC)
tKC.wxXCkey=1
_(oHC,aJC)
return oHC
}
cDC.wxXCkey=2
_2z(z,19,hEC,o4B,c3B,gg,cDC,'label','labelIndex','labelIndex')
_(e8B,fCC)
}
e8B.wxXCkey=1
_(l5B,t7B)
return l5B
}
h1B.wxXCkey=2
_2z(z,7,o2B,e,s,gg,h1B,'bank','bankIndex','bankIndex')
_(oVB,cZB)
_(r,oVB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/ecny-wallet/index.wxml'] = [$gwx50_XC_4, './finance-pay/pages/cashier/components/ecny-wallet/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/ecny-wallet/index.wxml'] = $gwx50_XC_4( './finance-pay/pages/cashier/components/ecny-wallet/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['finance-pay/pages/cashier/components/ecny-wallet/index.wxss'] = setCssToHead([".",[1],"ecny-wallet-front{background:#fff;border-radius:",[0,24],";bottom:600;box-sizing:border-box;height:",[0,648],";left:50%;margin-left:",[0,-311],";margin-top:",[0,-440],";opacity:0;padding:",[0,43]," 0;position:absolute;text-align:center;top:50%;-webkit-transform:scale(1.05);transform:scale(1.05);transition:all .15s ease-in-out;width:",[0,622],";z-index:999}\n.",[1],"transform-wallet{opacity:1;-webkit-transform:scale(1);transform:scale(1)}\nwx-h1{color:#222;font-size:",[0,36],";font-weight:700;line-height:",[0,36],"}\n.",[1],"close-btn{background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADYAAAA2CAYAAACMRWrdAAAAAXNSR0IArs4c6QAAAntJREFUaAXtmk1uwjAQhUlVcQYu0N6DO6SLsOqGVXucsmLDiiyaO3CP9gKcAVWifggjN/Vv/MZqJUdCNo49876xY+yY2axeNQI1AjUCNQIJERiG4QGfhCaiVWP1ND4Vfd+/nc/nF9Rpmma3WCzWy+Xyy9dG6t7hcLg/Ho9bpecZPpSeTdd1ry5/TjBE5nQ6fZgNlbF3BbcqDXeF2iuoJ1PPfD5/bNv20yzT+TudiUlhWEVtD0cx9Rl1XFAh204wRALDb2ygJJwPCtpcvQXNTjDcxDOF4Ye8eZWAC0DhkVibmsZ55zOmK0Y4oD9zDJ9BMAAyHOlAhVKWryiwUnAsKOiNBpOGY0Ilg0nBsaEmgbHhJKAmg7HgpKCywHLhJKGywabCSUNRwFLhSkDRwGLhUA+L6PEq/SKEvHNI+h2DAN8V6I0BbRVUO7YhsR2igkGwD24MhO8SUBe7Nme5ZbFwUlBiYDB8hettQ+/iuGkGtfXopHbj3v0YBPzXSwTMGIq/JgodKPSk5GuGOnnoSPtSo6d+vE1CGzVRFJ3uaUMxAIV3FB0+mAnHwcEPNntYUoZiBNTtvUhK3XEAUr5ng00ROqVNChTqZoHlCMxpGwM5GYwhjGHDBTkJjCmIacuETAaTECJhMwlMQoCOMtt2NBjbsQYyU6aPKDCmQxPElmf5CoKxHNkgXGUMn14whgOX+FB5rm/vWlGt33Dma1vQih/ZYgOq1pYrz9py6wuOs8dsZ9AwJLmdtwn19RztDLo0FEB9PWcLhC5zDsXrGfRGV1RQ+DvEbZWuy0ukBtxO+1N6Nr4zaF3Pmcb+YcRpgHzjr+kh41VzNQI1AjUCQhH4BtoZMcNRdyjfAAAAAElFTkSuQmCC) no-repeat;background-position:50%;background-size:",[0,36]," ",[0,36],";height:",[0,24],";padding:",[0,24],";position:absolute;right:",[0,20],";top:",[0,28],";width:",[0,24],"}\n.",[1],"order-info{margin:",[0,84]," 0 ",[0,49],"}\n.",[1],"order-fee{color:#111;font-family:MTfin;font-size:",[0,74],";line-height:",[0,74],";margin-bottom:",[0,12],"}\n.",[1],"order-fee wx-text{color:#111;font-size:",[0,48],";line-height:",[0,48],";margin-right:",[0,6],"}\n.",[1],"order-original-fee{color:rgba(0,0,0,.5);font-size:",[0,24],";line-height:",[0,24],";text-decoration:line-through}\nwx-scroll-view{height:",[0,500],";margin-top:",[0,36],";text-align:left}\n.",[1],"wallet-item{border-top:",[0,1]," solid rgba(0,0,0,.06);box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-flow:column;flex-flow:column;height:",[0,130],";-webkit-justify-content:center;justify-content:center;padding:0 ",[0,30],";position:relative}\n.",[1],"item-bank-info{height:",[0,30],";line-height:",[0,30],"}\n.",[1],"item-bank-info \x3e wx-image{display:inline-block;height:",[0,32],";margin-right:",[0,12],";vertical-align:middle;width:",[0,32],"}\n.",[1],"item-bank-info wx-text{color:rgba(0,0,0,.9);display:inline-block;font-size:",[0,32],";line-height:",[0,32],";max-width:80%;overflow:hidden;text-overflow:ellipsis;vertical-align:middle;white-space:nowrap}\n.",[1],"checked .",[1],"item-bank-info \x3e wx-span{background:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADYAAAA2CAYAAACMRWrdAAAAAXNSR0IArs4c6QAABAhJREFUaAXtl1uIVlUUx//b8ZL3C4YiopCQICjiBaIIFUsGR5QImfBBIh/yguaoFWGRgr6Il2xUSHpI8YbkSKOhE002kIIogvrim+AF0heNaNK8bH/74JGv495nvm++uXwP+7ycc9baZ+31W2vttfeR4hUjECMQIxAjECMQIxAjECMQI+CPgPGLK0tqv9F0PdZOGU3Esyuq0mqzWhfyvKx4MLtNs2V10kqvpCA4fU99NcGs0J+pLHvvkRVU0rvdrrfxp7EQyvnH+1D9q/l5vvbMU3anjky9oaf6GYh+7fGjIsHsVk0lLaeBGuiDMkb3KcxGny6VVVwp0igm0SR+AWpw6mThHaiHQH+Qt77c+IoCs99qgp7oV2s1rBAmfQbqEdALzTo1pbLQvWK6ImvqdTLRQqZG+pwF6gnyWrNWx3z6rKwiMmZ36DWgmoNQoo0YLS4WykF2O5jdqTHk4jegRmej7t7JlAVqiVmjQz59SNatYLZeo1g1DmpsyEHky8jUDzl6r6qodk+nGsHX49VH18wy3fVaKlGY2HyYQI0LfUoDWAXUdyF9nrzNjLH713FOu2Efq0WtusUi/zzPYDE69qnhlJ9bU+ND400PfUb3qw/p25LndkUW9RSW7UXa7//GUfcbieSGtoz79HYPx6HWJFOTfXonA+or1tSmkL4YeX7GrGZkoZxRZF+TyU+LmaBwDPvUIKCayFQYymhzuVBuznww6XahY4XP9qm2ALe8UJb3bHdrAI3iFFDTQ+OohK1UwpchfSnyfLD+Os5kl4MGrXax5j4M6p8rCEBfTuMnyPSbobHMUw9UyVUQspcLZj5OjjA1LLDrPgPPy/R74Gp9eiej/PqwE/1EpmaGxmB/r9bok5C+PfJcMGeQer+Na7OZ/JZvAuCqcPwAcC/9H9mj6q3/dIwx7/q+TexL+7RWS8kY7B13tQmWTL6SjPXUO0x+xzc1Hrn98Cht/AWAPYPspo6gq/F9k9g1OgzURx0NldgOTeqTs1YmEtffyUDo9N3KxlDN4egcUAcZFyxRKqCBv65aM4tdshMu7Jd2ATcNuGacHuT7EoN/A9eCfp5P72SMOcEv5PvJGg4NKlNeMpibj437LU4Obj/qX+r8lF2TemmBWcUPYydeRa2x7PymTmcJ+wKi8iCry3sH6gzfvdfZUM6HdmUsdZ5O6MqtgbLrlcpCd6D+0KuqNov1T2hMR8rblbHUATbUk5xdFuG0+7sNXkTvvIZobldBOUfKAnMGKMsfuQVbNtCX2OmqzRKaShdeZYM5X8ncfor6pXMjUFfZ3OcAf78LmZKpylpjWWfpljUU5Xog3Y9pE8feL2jpf2XHxfcYgRiBGIEYgRiBGIEYgRiBGIEYgU6IwDNv+v+vQdWpKAAAAABJRU5ErkJggg\x3d\x3d) no-repeat;background-size:100% 100%;height:",[0,44],";margin-top:",[0,-20],";position:absolute;right:",[0,30],";top:50%;width:",[0,44],"}\n.",[1],"item-discount-tag{line-height:",[0,30],";margin:",[0,12]," 0 0 ",[0,42],";overflow:hidden;white-space:nowrap}\n.",[1],"item-discount-tag wx-view{border:",[0,2]," solid #ffc49e;border-radius:",[0,6],";color:#ff6000;display:inline-block;font-family:700;font-size:",[0,20],";height:",[0,30],";line-height:",[0,30],";margin-right:",[0,6],";padding:0 ",[0,6],";vertical-align:middle;width:auto}\n.",[1],"item-discount-tag wx-view wx-text{background:#ff6000;border-radius:",[0,6]," 0 0;color:#fff;display:inline-block;font-size:",[0,20],";height:",[0,34],";line-height:",[0,34],";margin:",[0,-2]," ",[0,8]," 0 ",[0,-8],";text-align:center;width:",[0,34],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./finance-pay/pages/cashier/components/ecny-wallet/index.wxss:1:4575)",{path:"./finance-pay/pages/cashier/components/ecny-wallet/index.wxss"});
}