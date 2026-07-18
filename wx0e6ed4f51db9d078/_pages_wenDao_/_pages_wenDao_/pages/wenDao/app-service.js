var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/wenDao/aiView/index',{"navigationBarTitleText":"携程问道","navigationBarBackgroundColor":"#ecf2fa","navigationBarTextStyle":"black","usingComponents":{"header-tip":"../component/HeaderTip/HeaderTip","conversation-item":"../component/conversationItem/ConversationItem","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/wenDao/component/HeaderTip/HeaderTip',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/wenDao/component/cardItem/CardItem',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/wenDao/component/conversationItem/ConversationItem',{"component":true,"usingComponents":{"mp-html":"../mp-html/index","card-item":"../cardItem/CardItem","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/wenDao/component/mp-html/index',{"component":true,"usingComponents":{"node":"./node/node","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/wenDao/component/mp-html/node/node',{"component":true,"usingComponents":{"node":"./node","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("pages/wenDao/chunk_0",["pages/wenDao/aiView/index","pages/wenDao/component/HeaderTip/HeaderTip","pages/wenDao/component/cardItem/CardItem","pages/wenDao/component/conversationItem/ConversationItem","pages/wenDao/component/mp-html/index","pages/wenDao/component/mp-html/node/node"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx49 || [];
__WXML_GLOBAL__.ops_set.$gwx49=z;
__WXML_GLOBAL__.ops_init.$gwx49=true;
var nv_require=function(){var nnm={"m_./pages/wenDao/component/mp-html/node/node.wxml:isInline":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/wenDao/component/mp-html/node/node.wxml']={};
f_['./pages/wenDao/component/mp-html/node/node.wxml']['isInline'] =nv_require("m_./pages/wenDao/component/mp-html/node/node.wxml:isInline");
function np_0(){var nv_module={nv_exports:{}};var nv_e = ({nv_abbr:!0,nv_b:!0,nv_big:!0,nv_code:!0,nv_del:!0,nv_em:!0,nv_i:!0,nv_ins:!0,nv_label:!0,nv_q:!0,nv_small:!0,nv_span:!0,nv_strong:!0,nv_sub:!0,nv_sup:!0,});nv_module.nv_exports = (function (nv_n,nv_i){return(nv_e[((nt_0=(nv_n),null==nt_0?undefined:'number'=== typeof nt_0?nt_0:"nv_"+nt_0))] || -1 !== (nv_i || "").nv_indexOf("inline"))});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx49();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/wenDao/component/cardItem/AIRcommendModel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0,require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/classCallCheck"),r=require("../../../../@babel/runtime/helpers/createClass"),a=["精","热","免息","礼","立减","特卖","惠","积分兑换"];exports.default=function(){function i(e){t(this,i),wx.j("zN9"),this.type="",this.templateName="",this.productInfo={},this.roomTypeStatus="",this.priceType="",this.topLeftTag="",this.url="",this.index=0,this.callId="",this.reqUuid="",this.typeName=""}return r(i,[{key:"handleDta",value:function(){var t=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("js4"),this.type=r.type,this.url=r.url,this.templateName=this.getTemplateName(r.type),this.topLeftTag=this.getTopLeftTag(r.type),console.log("handleDta-",this.type,this.templateName),this.productInfo=e(e(e(e(e(e({},r.hotelCard),r.poiCard),r.routeCard),r.travelPhotoCard),r.destinationCard),r.boardCard),this.productInfo.tags&&(this.productInfo.tags=this.productInfo.tags.map((function(e){return wx.j("9fo"),t.handleTags(e)}))),console.log("tags===",this.productInfo.tags),this.productInfo.normTagList&&(this.productInfo.normTagList=this.productInfo.normTagList.map((function(e){return wx.j("YOs"),t.handleTags(e)}))),this.typeName=this.handleTypeName()}},{key:"handleTags",value:function(e){return wx.j("jC0"),a.some((function(t){return e.includes(t)}))?{type:!0,value:e}:{value:e}}},{key:"getTopLeftTag",value:function(){wx.j("uF3");return{1:"酒店",2:"景点",3:"攻略",4:"",5:"",7:""}[this.type]||""}},{key:"getTemplateName",value:function(){wx.j("ccm");return{1:"AIHotelCard",2:"AIPoiCard",3:"AITravelPhotoCard",4:"AIDestinationCard",5:"AIRouteCard",7:"AIRankingCard"}[this.type]||"AICardBase"}},{key:"roomStatusStr",value:function(){switch(wx.j("Zra"),self.roomTypeStatus){case 1:return"暂时停业";case 2:return"暂不可订";case 3:return"满房"}return null}},{key:"handleTypeName",value:function(){if(wx.j("i2C"),7==this.type)return this.productInfo.type;return{1:"Hotel",2:"Poi",3:"TravelPhoto",4:"Destination",5:"Route"}[this.type]}},{key:"priceStatus",value:function(){switch(wx.j("UJK"),self.priceType){case 1:return"免费预约";case 4:return"免费";case 6:return"暂无报价"}return nil}}]),i}();
},{isPage:false,isComponent:false,currentFile:'pages/wenDao/component/cardItem/AIRcommendModel.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/wenDao/component/conversationItem/ConversationModel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=exports.ReplyStatus=exports.ReplyCommentStatus=void 0;var t=require("../../../../@babel/runtime/helpers/classCallCheck"),i=require("../../../../@babel/runtime/helpers/createClass"),s=require("../../../../cwx/cwx.js"),r=require("../../util"),a=e(require("../cardItem/AIRcommendModel")),o=exports.ReplyStatus={Loading:0,Fail:1,Success:2,Typing:3,Ready:4,Stop:5},d=exports.ReplyCommentStatus={Normal:0,Like:1,Unlike:2};exports.default=function(){function e(){t(this,e),wx.j("YIF"),this.index=0,this.commentStatus=d.Normal,this.askText="",this.replyOriText="",this.showText="",this.typingIndex=0,this.status=o.Loading,this.url="",this.reqUuid="",this.callId="",this.extMap={},this.isSeparate=!1,this.isTypingEnd=!1,this.showSmallText="",this.cardsInfo=[],this.autoUrlJump=!1}return i(e,[{key:"addStreamData",value:function(e){if(wx.j("KTg"),this.status!==o.Stop){var t=e.responseText,i=e.callId,s=e.reqUuid;t&&(this.status=o.Typing,this.replyOriText+=t,this.requuid=s,this.callId=i,this.showText=(0,r.markdownToWxml)(this.replyOriText,!0))}}},{key:"loadData",value:function(e,t){var i=this;if(wx.j("cnH"),this.status!==o.Stop){var d=e.responseText,l=void 0===d?"":d,u=e.callId,n=void 0===u?"":u,p=e.reqUuid,c=void 0===p?"":p,h=e.responseUrl,x=void 0===h?"":h,m=e.cardsInfo,f=void 0===m?"":m,I=e.extMap,y=void 0===I?{}:I;if(this.status=t,this.extMap=y,this.callId=n,this.reqUuid=c,this.replyOriText=l,this.showText=(0,r.markdownToWxml)(this.replyOriText,!0),this.url=x,this.showSmallText=(null==y?void 0:y.showSmallText)||"",this.autoUrlJump="1"==(null==y?void 0:y.autoUrlJump),f){var v=JSON.parse(f),T=[];null==v||v.map((function(e,t){wx.j("r9l");var r=new a.default;r.callId=n,r.reqUuid=c,r.index=t,r.handleDta(e),T.push(r),console.log("gs_wendaodialog_view_recommend",{callid:i.callId,requestid:i.reqUuid,index:t,producttype:r.typeName,productid:r.productInfo.productId,productname:r.productInfo.productName}),s.cwx.sendUbtByPage.ubtTrace("gs_wendaodialog_view_recommend",{callid:i.callId,requestid:i.reqUuid,index:t,producttype:r.typeName,productid:r.productInfo.productId,productname:r.productInfo.productName})})),this.cardsInfo=T,console.log("cardsInfo==",this.cardsInfo)}}}}]),e}();
},{isPage:false,isComponent:false,currentFile:'pages/wenDao/component/conversationItem/ConversationModel.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/wenDao/component/mp-html/parser.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){var s;if(wx.j("D04"),"undefined"==typeof Symbol||null==t[Symbol.iterator]){if(Array.isArray(t)||(s=i(t))||e&&t&&"number"==typeof t.length){s&&(t=s);var n=0,a=function(){};return{s:a,n:function(){return wx.j("wxF"),n>=t.length?{done:!0}:{done:!1,value:t[n++]}},e:function(t){throw wx.j("oyO"),t},f:a}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var r,o=!0,l=!1;return{s:function(){wx.j("tA1"),s=t[Symbol.iterator]()},n:function(){wx.j("B0s");var t=s.next();return o=t.done,t},e:function(t){wx.j("IOf"),l=!0,r=t},f:function(){wx.j("PmL");try{o||null==s.return||s.return()}finally{if(l)throw r}}}}function i(t,i){if(wx.j("Tmq"),t){if("string"==typeof t)return e(t,i);var s=Object.prototype.toString.call(t).slice(8,-1);return"Object"===s&&t.constructor&&(s=t.constructor.name),"Map"===s||"Set"===s?Array.from(t):"Arguments"===s||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(s)?e(t,i):void 0}}function e(t,i){wx.j("tLr"),(null==i||i>t.length)&&(i=t.length);for(var e=0,s=new Array(i);e<i;e++)s[e]=t[e];return s}function s(t){wx.j("uli");for(var i=Object.create(null),e=t.split(","),s=e.length;s--;)i[e[s]]=!0;return i}function n(t,i){wx.j("T60");for(var e=t.indexOf("&");-1!==e;){var s=t.indexOf(";",e+3),n=void 0;if(-1===s)break;"#"===t[e+1]?(n=parseInt(("x"===t[e+2]?"0":"")+t.substring(e+2,s)),isNaN(n)||(t=t.substr(0,e)+String.fromCharCode(n)+t.substr(s+1))):(n=t.substring(e+1,s),(l.entities[n]||"amp"===n&&i)&&(t=t.substr(0,e)+(l.entities[n]||"&")+t.substr(s+1))),e=t.indexOf("&",e+1)}return t}function a(t){wx.j("T0l");for(var i=t.length-1,e=i;e>=-1;e--)(-1===e||t[e].c||!t[e].name||"div"!==t[e].name&&"p"!==t[e].name&&"h"!==t[e].name[0]||(t[e].attrs.style||"").includes("inline"))&&(i-e>=5&&t.splice(e+1,i-e,{name:"div",attrs:{},children:t.slice(e+1,i+1)}),i=e-1)}function r(t){wx.j("u2A"),this.options=t.data||{},this.tagStyle=Object.assign({},l.tagStyle,this.options.tagStyle),this.imgList=t.imgList||[],this.imgList._unloadimgs=0,this.plugins=t.plugins||[],this.attrs=Object.create(null),this.stack=[],this.nodes=[],this.pre=(this.options.containerStyle||"").includes("white-space")&&this.options.containerStyle.includes("pre")?2:0}function o(t){wx.j("aTl"),this.handler=t}require("../../../../@babel/runtime/helpers/Arrayincludes");var l={trustTags:s("a,abbr,ad,audio,b,blockquote,br,code,col,colgroup,dd,del,dl,dt,div,em,fieldset,h1,h2,h3,h4,h5,h6,hr,i,img,ins,label,legend,li,ol,p,q,ruby,rt,source,span,strong,sub,sup,table,tbody,td,tfoot,th,thead,tr,title,ul,video"),blockTags:s("address,article,aside,body,caption,center,cite,footer,header,html,nav,pre,section"),ignoreTags:s("area,base,canvas,embed,frame,head,iframe,input,link,map,meta,param,rp,script,source,style,textarea,title,track,wbr"),voidTags:s("area,base,br,col,circle,ellipse,embed,frame,hr,img,input,line,link,meta,param,path,polygon,rect,source,track,use,wbr"),entities:{lt:"<",gt:">",quot:'"',apos:"'",ensp:" ",emsp:" ",nbsp:" ",semi:";",ndash:"–",mdash:"—",middot:"·",lsquo:"‘",rsquo:"’",ldquo:"“",rdquo:"”",bull:"•",hellip:"…",larr:"←",uarr:"↑",rarr:"→",darr:"↓"},tagStyle:{address:"font-style:italic",big:"display:inline;font-size:1.2em",caption:"display:table-caption;text-align:center",center:"text-align:center",cite:"font-style:italic",dd:"margin-left:40px",mark:"background-color:yellow",pre:"font-family:monospace;white-space:pre",s:"text-decoration:line-through",small:"display:inline;font-size:0.8em",strike:"text-decoration:line-through",u:"text-decoration:underline"},svgDict:{animatetransform:"animateTransform",lineargradient:"linearGradient",viewbox:"viewBox",attributename:"attributeName",repeatcount:"repeatCount",repeatdur:"repeatDur",foreignobject:"foreignObject"}},h={},c=wx.getSystemInfoSync(),d=c.windowWidth,p=c.system,u=s(" ,\r,\n,\t,\f"),f=0;r.prototype.parse=function(t){wx.j("Wtz");for(var i=this.plugins.length;i--;)this.plugins[i].onUpdate&&(t=this.plugins[i].onUpdate(t,l)||t);for(new o(this).parse(t);this.stack.length;)this.popNode();return this.nodes.length>50&&a(this.nodes),this.nodes},r.prototype.expose=function(){wx.j("Btx");for(var t=this.stack.length;t--;){var i=this.stack[t];if(i.c||"a"===i.name||"video"===i.name||"audio"===i.name)return;i.c=1}},r.prototype.hook=function(t){wx.j("PW1");for(var i=this.plugins.length;i--;)if(this.plugins[i].onParse&&!1===this.plugins[i].onParse(t,this))return!1;return!0},r.prototype.getUrl=function(t){wx.j("iD0");var i=this.options.domain;return"/"===t[0]?"/"===t[1]?t=(i?i.split("://")[0]:"http")+":"+t:i&&(t=i+t):!i||t.includes("data:")||t.includes("://")||(t=i+"/"+t),t},r.prototype.parseStyle=function(t){wx.j("NNw");var i=t.attrs,e=(this.tagStyle[t.name]||"").split(";").concat((i.style||"").split(";")),s={},n="";i.id&&!this.xml&&(this.options.useAnchor?this.expose():"img"!==t.name&&"a"!==t.name&&"video"!==t.name&&"audio"!==t.name&&(i.id=void 0)),i.width&&(s.width=parseFloat(i.width)+(i.width.includes("%")?"%":"px"),i.width=void 0),i.height&&(s.height=parseFloat(i.height)+(i.height.includes("%")?"%":"px"),i.height=void 0);for(var a=0,r=e.length;a<r;a++){var o=e[a].split(":");if(!(o.length<2)){var l=o.shift().trim().toLowerCase(),h=o.join(":").trim();if("-"===h[0]&&h.lastIndexOf("-")>0||h.includes("safe"))n+=";".concat(l,":").concat(h);else if(!s[l]||h.includes("import")||!s[l].includes("import")){if(h.includes("url")){var c=h.indexOf("(")+1;if(c){for(;'"'===h[c]||"'"===h[c]||u[h[c]];)c++;h=h.substr(0,c)+this.getUrl(h.substr(c))}}else h.includes("rpx")&&(h=h.replace(/[0-9.]+\s*rpx/g,(function(t){return wx.j("DfE"),parseFloat(t)*d/750+"px"})));s[l]=h}}}return t.attrs.style=n,s},r.prototype.onTagName=function(t){wx.j("TRs"),this.tagName=this.xml?t:t.toLowerCase(),"svg"===this.tagName&&(this.xml=(this.xml||0)+1,l.ignoreTags.style=void 0)},r.prototype.onAttrName=function(t){wx.j("lnI"),"data-"===(t=this.xml?t:t.toLowerCase()).substr(0,5)?"data-src"!==t||this.attrs.src?"img"===this.tagName||"a"===this.tagName?this.attrName=t:this.attrName=void 0:this.attrName="src":(this.attrName=t,this.attrs[t]="T")},r.prototype.onAttrVal=function(t){wx.j("2I6");var i=this.attrName||"";"style"===i||"href"===i?this.attrs[i]=n(t,!0):i.includes("src")?this.attrs[i]=this.getUrl(n(t,!0)):i&&(this.attrs[i]=t)},r.prototype.onOpenTag=function(t){wx.j("9Om");var i=Object.create(null);i.name=this.tagName,i.attrs=this.attrs,this.attrs=Object.create(null);var e=i.attrs,s=this.stack[this.stack.length-1],n=s?s.children:this.nodes,a=this.xml?t:l.voidTags[i.name];if(h[i.name]&&(e.class=h[i.name]+(e.class?" "+e.class:"")),"embed"===i.name){var r=e.src||"";r.includes(".mp4")||r.includes(".3gp")||r.includes(".m3u8")||(e.type||"").includes("video")?i.name="video":(r.includes(".mp3")||r.includes(".wav")||r.includes(".aac")||r.includes(".m4a")||(e.type||"").includes("audio"))&&(i.name="audio"),e.autostart&&(e.autoplay="T"),e.controls="T"}if("video"!==i.name&&"audio"!==i.name||("video"!==i.name||e.id||(e.id="v"+f++),e.controls||e.autoplay||(e.controls="T"),i.src=[],e.src&&(i.src.push(e.src),e.src=void 0),this.expose()),a){if(!this.hook(i)||l.ignoreTags[i.name])return void("base"!==i.name||this.options.domain?"source"===i.name&&s&&("video"===s.name||"audio"===s.name)&&e.src&&s.src.push(e.src):this.options.domain=e.href);var o=this.parseStyle(i);if("img"===i.name){if(e.src&&(e.src.includes("webp")&&(i.webp="T"),e.src.includes("data:")&&"all"!==this.options.previewImg&&!e["original-src"]&&(e.ignore="T"),!e.ignore||i.webp||e.src.includes("cloud://"))){for(var c=this.stack.length;c--;){var p=this.stack[c];"table"!==p.name||i.webp||e.src.includes("cloud://")||(!o.display||o.display.includes("inline")?i.t="inline-block":i.t=o.display,o.display=void 0);var u=p.attrs.style||"";if(!u.includes("flex:")||u.includes("flex:0")||u.includes("flex: 0")||o.width&&!(parseInt(o.width)>100))if(u.includes("flex")&&"100%"===o.width)for(var g=c+1;g<this.stack.length;g++){var m=this.stack[g].attrs.style||"";if(!m.includes(";width")&&!m.includes(" width")&&0!==m.indexOf("width")){o.width="";break}}else u.includes("inline-block")&&(o.width&&"%"===o.width[o.width.length-1]?(p.attrs.style+=";max-width:"+o.width,o.width=""):p.attrs.style+=";max-width:100%");else{o.width="100% !important",o.height="";for(var v=c+1;v<this.stack.length;v++)this.stack[v].attrs.style=(this.stack[v].attrs.style||"").replace("inline-","")}"a"===p.name?i.a=p.attrs:p.c=1}i.i=this.imgList.length;var x=e["original-src"]||e.src;if(this.imgList.includes(x)){var y=x.indexOf("://");if(-1!==y){y+=3;for(var b=x.substr(0,y);y<x.length&&"/"!==x[y];y++)b+=Math.random()>.5?x[y].toUpperCase():x[y];b+=x.substr(y),x=b}}this.imgList.push(x),i.t||(this.imgList._unloadimgs+=1)}"inline"===o.display&&(o.display=""),e.ignore&&(o["max-width"]=o["max-width"]||"100%",e.style+=";-webkit-touch-callout:none"),parseInt(o.width)>d&&(o.height=void 0),isNaN(parseInt(o.width))||(i.w="T"),!isNaN(parseInt(o.height))&&(!o.height.includes("%")||s&&(s.attrs.style||"").includes("height"))&&(i.h="T"),i.w&&i.h&&o["object-fit"]&&("contain"===o["object-fit"]?i.m="aspectFit":"cover"===o["object-fit"]&&(i.m="aspectFill"))}else if("svg"===i.name)return n.push(i),this.stack.push(i),void this.popNode();for(var w in o)o[w]&&(e.style+=";".concat(w,":").concat(o[w].replace(" !important","")));e.style=e.style.substr(1)||void 0}else("pre"===i.name||(e.style||"").includes("white-space")&&e.style.includes("pre"))&&2!==this.pre&&(this.pre=i.pre=1),i.children=[],this.stack.push(i);n.push(i)},r.prototype.onCloseTag=function(t){var i;for(wx.j("jYY"),t=this.xml?t:t.toLowerCase(),i=this.stack.length;i--&&this.stack[i].name!==t;);if(-1!==i)for(;this.stack.length>i;)this.popNode();else if("p"===t||"br"===t){(this.stack.length?this.stack[this.stack.length-1].children:this.nodes).push({name:t,attrs:{class:h[t],style:this.tagStyle[t]}})}},r.prototype.popNode=function(){wx.j("89K");var i=this.stack.pop(),e=i.attrs,s=i.children,n=this.stack[this.stack.length-1],r=n?n.children:this.nodes;if(!this.hook(i)||l.ignoreTags[i.name])return"title"===i.name&&s.length&&"text"===s[0].type&&this.options.setTitle&&wx.setNavigationBarTitle({title:s[0].text}),void r.pop();if(i.pre&&2!==this.pre){this.pre=i.pre=void 0;for(var o=this.stack.length;o--;)this.stack[o].pre&&(this.pre=1)}if("svg"===i.name){if(this.xml>1)return void this.xml--;var h="",c=e.style;return e.style="",e.xmlns="http://www.w3.org/2000/svg",function i(e){if(wx.j("Ic7"),"text"!==e.type){var s=l.svgDict[e.name]||e.name;if("foreignObject"===s){var n,a=t(e.children||[]);try{for(a.s();!(n=a.n()).done;){var r=n.value;if(r.attrs&&!r.attrs.xmlns){r.attrs.xmlns="http://www.w3.org/1999/xhtml";break}}}catch(t){a.e(t)}finally{a.f()}}for(var o in h+="<"+s,e.attrs){var c=e.attrs[o];c&&(h+=" ".concat(l.svgDict[o]||o,'="').concat(c.replace(/"/g,""),'"'))}if(e.children){h+=">";for(var d=0;d<e.children.length;d++)i(e.children[d]);h+="</"+s+">"}else h+="/>"}else h+=e.text}(i),i.name="img",i.attrs={src:"data:image/svg+xml;utf8,"+h.replace(/#/g,"%23"),style:c,ignore:"T"},i.children=void 0,this.xml=!1,void(l.ignoreTags.style=!0)}var p={};if(e.align&&("table"===i.name?"center"===e.align?p["margin-inline-start"]=p["margin-inline-end"]="auto":p.float=e.align:p["text-align"]=e.align,e.align=void 0),e.dir&&(p.direction=e.dir,e.dir=void 0),"font"===i.name&&(e.color&&(p.color=e.color,e.color=void 0),e.face&&(p["font-family"]=e.face,e.face=void 0),e.size)){var u=parseInt(e.size);isNaN(u)||(u<1?u=1:u>7&&(u=7),p["font-size"]=["x-small","small","medium","large","x-large","xx-large","xxx-large"][u-1]),e.size=void 0}if((e.class||"").includes("align-center")&&(p["text-align"]="center"),Object.assign(p,this.parseStyle(i)),"table"!==i.name&&parseInt(p.width)>d&&(p["max-width"]="100%",p["box-sizing"]="border-box"),l.blockTags[i.name])i.name="div";else if(l.trustTags[i.name]||this.xml)if("a"===i.name||"ad"===i.name)this.expose();else if("video"===i.name||"audio"===i.name)(p.height||"").includes("auto")&&(p.height=void 0),i.children=void 0;else if("ul"!==i.name&&"ol"!==i.name||!i.c)if("table"===i.name){var f=parseFloat(e.cellpadding),g=parseFloat(e.cellspacing),m=parseFloat(e.border),v=p["border-color"],x=p["border-style"];if(i.c&&(isNaN(f)&&(f=2),isNaN(g)&&(g=2)),m&&(e.style+=";border:".concat(m,"px ").concat(x||"solid"," ").concat(v||"gray")),i.flag&&i.c){i.flag=void 0,p.display="grid","collapse"===p["border-collapse"]&&(p["border-collapse"]=void 0,g=0),g?(p["grid-gap"]=g+"px",p.padding=g+"px"):m&&(e.style+=";border-left:0;border-top:0");var y=[],b=[],w=[],k={};!function i(e){wx.j("avf");for(var s=0;s<e.length;s++)if("tr"===e[s].name)b.push(e[s]);else if("colgroup"===e[s].name){var n,a=1,r=t(e[s].children||[]);try{for(r.s();!(n=r.n()).done;){var o=n.value;if("col"===o.name){var l=o.attrs.style||"",h=l.indexOf("width")?l.indexOf(";width"):0;if(-1!==h){var c=l.indexOf(";",h+6);-1===c&&(c=l.length),y[a]=l.substring(h?h+7:6,c)}a+=1}}}catch(t){r.e(t)}finally{r.f()}}else i(e[s].children||[])}(s);for(var j=1;j<=b.length;j++){for(var N=1,T=0;T<b[j-1].children.length;T++){var O=b[j-1].children[T];if("td"===O.name||"th"===O.name){for(;k[j+"."+N];)N++;O.c=1;var I=O.attrs.style||"",S=I.indexOf("width")?I.indexOf(";width"):0;if(-1!==S){var A=I.indexOf(";",S+6);-1===A&&(A=I.length),O.attrs.colspan||(y[N]=I.substring(S?S+7:6,A)),I=I.substr(0,S)+I.substr(A)}if(-1!==(S=(I+=";display:flex;flex-direction:column").indexOf("vertical-align"))){var C=I.substr(S+15,10);C.includes("middle")?I+=";justify-content:center":C.includes("bottom")&&(I+=";justify-content:flex-end")}else I+=";justify-content:center";if(-1!==(S=I.indexOf("text-align"))){var L=I.substr(S+11,10);L.includes("center")?I+=";justify-content: center":L.includes("right")&&(I+=";justify-content: right")}if(I=(m?";border:".concat(m,"px ").concat(x||"solid"," ").concat(v||"gray")+(g?"":";border-right:0;border-bottom:0"):"")+(f?";padding:".concat(f,"px"):"")+";"+I,O.attrs.colspan&&(I+=";grid-column-start:".concat(N,";grid-column-end:").concat(N+parseInt(O.attrs.colspan)),O.attrs.rowspan||(I+=";grid-row-start:".concat(j,";grid-row-end:").concat(j+1)),N+=parseInt(O.attrs.colspan)-1),O.attrs.rowspan){I+=";grid-row-start:".concat(j,";grid-row-end:").concat(j+parseInt(O.attrs.rowspan)),O.attrs.colspan||(I+=";grid-column-start:".concat(N,";grid-column-end:").concat(N+1));for(var z=1;z<O.attrs.rowspan;z++)for(var q=0;q<(O.attrs.colspan||1);q++)k[j+z+"."+(N-q)]=1}I&&(O.attrs.style=I),w.push(O),N++}}if(1===j){for(var F="",U=1;U<N;U++)F+=(y[U]?y[U]:"auto")+" ";p["grid-template-columns"]=F}}i.children=w}else i.c&&(p.display="table"),isNaN(g)||(p["border-spacing"]=g+"px"),(m||f||i.c)&&function t(e){wx.j("L6e");for(var s=0;s<e.length;s++){var n=e[s];i.c&&(n.c=1),"th"===n.name||"td"===n.name?(m&&(n.attrs.style="border:".concat(m,"px ").concat(x||"solid"," ").concat(v||"gray",";").concat(n.attrs.style||"")),f&&(n.attrs.style="padding:".concat(f,"px;").concat(n.attrs.style||""))):n.children&&t(n.children)}}(s);if(this.options.scrollTable&&!(e.style||"").includes("inline")){var D=Object.assign({},i);i.name="div",i.attrs={style:"overflow-x:auto;padding:1px"},i.children=[D],e=D.attrs}}else if(("tbody"===i.name||"tr"===i.name)&&i.flag&&i.c)i.flag=void 0,function t(i){wx.j("MFf");for(var e=0;e<i.length;e++)if("td"===i[e].name)for(var s=0,n=["color","background","background-color"];s<n.length;s++){var a=n[s];p[a]&&(i[e].attrs.style=a+":"+p[a]+";"+(i[e].attrs.style||""))}else t(i[e].children||[])}(s);else if("td"!==i.name&&"th"!==i.name||!e.colspan&&!e.rowspan){if("ruby"===i.name){i.name="span";for(var V=0;V<s.length-1;V++)"text"===s[V].type&&"rt"===s[V+1].name&&(s[V]={name:"span",attrs:{style:"display:inline-block;text-align:center"},children:[{name:"div",attrs:{style:"font-size:50%;"+(s[V+1].attrs.style||"")},children:s[V+1].children},s[V]]},s.splice(V+1,1))}}else for(var B=this.stack.length;B--;)"table"!==this.stack[B].name&&"tbody"!==this.stack[B].name&&"tr"!==this.stack[B].name||(this.stack[B].flag=1);else{var M={a:"lower-alpha",A:"upper-alpha",i:"lower-roman",I:"upper-roman"};M[e.type]&&(e.style+=";list-style-type:"+M[e.type],e.type=void 0),i.c=1;for(var P=s.length;P--;)"li"===s[P].name&&(s[P].c=1)}else i.name="span";if((p.display||"").includes("flex")&&!i.c)for(var W=s.length;W--;){var Z=s[W];Z.f&&(Z.attrs.style=(Z.attrs.style||"")+Z.f,Z.f=void 0)}var E=n&&((n.attrs.style||"").includes("flex")||(n.attrs.style||"").includes("grid"))&&!i.c&&!(p.display||"").includes("inline");for(var K in E&&(i.f=";max-width:100%"),s.length>=50&&i.c&&!(p.display||"").includes("flex")&&a(s),p)if(p[K]){var Y=";".concat(K,":").concat(p[K].replace(" !important",""));E&&(K.includes("flex")&&"flex-direction"!==K||"align-self"===K||K.includes("grid")||"-"===p[K][0]||K.includes("width")&&Y.includes("%"))?(i.f+=Y,"width"===K&&(e.style+=";width:100%")):e.style+=Y}e.style=e.style.substr(1)||void 0},r.prototype.onText=function(t){if(wx.j("9MJ"),!this.pre){for(var i,e="",s=0,a=t.length;s<a;s++)u[t[s]]?(" "!==e[e.length-1]&&(e+=" "),"\n"!==t[s]||i||(i=!0)):e+=t[s];if(" "===e&&i)return;t=e}var r=Object.create(null);r.type="text",r.text=n(t),this.hook(r)&&("force"===this.options.selectable&&p.includes("iOS")&&!wx.canIUse("rich-text.user-select")&&this.expose(),(this.stack.length?this.stack[this.stack.length-1].children:this.nodes).push(r))},o.prototype.parse=function(t){wx.j("Kih"),this.content=t||"",this.i=0,this.start=0,this.state=this.text;for(var i=this.content.length;-1!==this.i&&this.i<i;)this.state()},o.prototype.checkClose=function(t){wx.j("W3O");var i="/"===this.content[this.i];return!!(">"===this.content[this.i]||i&&">"===this.content[this.i+1])&&(t&&this.handler[t](this.content.substring(this.start,this.i)),this.i+=i?2:1,this.start=this.i,this.handler.onOpenTag(i),"script"===this.handler.tagName?(this.i=this.content.indexOf("</",this.i),-1!==this.i&&(this.i+=2,this.start=this.i),this.state=this.endTag):this.state=this.text,!0)},o.prototype.text=function(){if(wx.j("3qm"),this.i=this.content.indexOf("<",this.i),-1!==this.i){var t=this.content[this.i+1];if(t>="a"&&t<="z"||t>="A"&&t<="Z")this.start!==this.i&&this.handler.onText(this.content.substring(this.start,this.i)),this.start=++this.i,this.state=this.tagName;else if("/"===t||"!"===t||"?"===t){this.start!==this.i&&this.handler.onText(this.content.substring(this.start,this.i));var i=this.content[this.i+2];if("/"===t&&(i>="a"&&i<="z"||i>="A"&&i<="Z"))return this.i+=2,this.start=this.i,void(this.state=this.endTag);var e="--\x3e";"!"===t&&"-"===this.content[this.i+2]&&"-"===this.content[this.i+3]||(e=">"),this.i=this.content.indexOf(e,this.i),-1!==this.i&&(this.i+=e.length,this.start=this.i)}else this.i++}else this.start<this.content.length&&this.handler.onText(this.content.substring(this.start,this.content.length))},o.prototype.tagName=function(){if(wx.j("LBh"),u[this.content[this.i]]){for(this.handler.onTagName(this.content.substring(this.start,this.i));u[this.content[++this.i]];);this.i<this.content.length&&!this.checkClose()&&(this.start=this.i,this.state=this.attrName)}else this.checkClose("onTagName")||this.i++},o.prototype.attrName=function(){wx.j("0TQ");var t=this.content[this.i];if(u[t]||"="===t){this.handler.onAttrName(this.content.substring(this.start,this.i));for(var i="="===t,e=this.content.length;++this.i<e;)if(t=this.content[this.i],!u[t]){if(this.checkClose())return;if(i)return this.start=this.i,void(this.state=this.attrVal);if("="!==this.content[this.i])return this.start=this.i,void(this.state=this.attrName);i=!0}}else this.checkClose("onAttrName")||this.i++},o.prototype.attrVal=function(){wx.j("ym3");var t=this.content[this.i],i=this.content.length;if('"'===t||"'"===t){if(this.start=++this.i,this.i=this.content.indexOf(t,this.i),-1===this.i)return;this.handler.onAttrVal(this.content.substring(this.start,this.i))}else for(;this.i<i;this.i++){if(u[this.content[this.i]]){this.handler.onAttrVal(this.content.substring(this.start,this.i));break}if(this.checkClose("onAttrVal"))return}for(;u[this.content[++this.i]];);this.i<i&&!this.checkClose()&&(this.start=this.i,this.state=this.attrName)},o.prototype.endTag=function(){wx.j("9tZ");var t=this.content[this.i];if(u[t]||">"===t||"/"===t){if(this.handler.onCloseTag(this.content.substring(this.start,this.i)),">"!==t&&(this.i=this.content.indexOf(">",this.i),-1===this.i))return;this.start=++this.i,this.state=this.text}else this.i++},module.exports=r;
},{isPage:false,isComponent:false,currentFile:'pages/wenDao/component/mp-html/parser.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/wenDao/miniprogram-text-decoder.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../@babel/runtime/helpers/classCallCheck"),t=require("../../@babel/runtime/helpers/createClass");if(Object.defineProperty(exports,"__esModule",{value:!0}),"undefined"==typeof TextDecoder){var o=String.fromCharCode,a=Object.prototype.toString,n=a.call(ArrayBuffer.prototype),i="undefined"!=typeof SharedArrayBuffer?a.call(SharedArrayBuffer):"",d=function(e){wx.j("FpC");var r=e.charCodeAt(0),t=0|e.length,a=1114112,n=0,i="";switch(r>>>4){case 12:case 13:a=(31&r)<<6|63&e.charCodeAt(1),n=a<128?0:2;break;case 14:a=(15&r)<<12|(63&e.charCodeAt(1))<<6|63&e.charCodeAt(2),n=a<2048?0:3;break;case 15:r>>>3==30&&(a=(7&r)<<18|(63&e.charCodeAt(1))<<12|(63&e.charCodeAt(2))<<6|e.charCodeAt(3),n=a<65536?0:4)}for(n&&(t<n?n=0:a<65536?i=o(a):a<1114112?(a=a-65664|0,i=o(55296+(a>>>10)|0,56320+(1023&a)|0)):n=0);n<t;n=n+1|0)i+=" ";return i},c=["utf-8","utf8","unicode-1-1-utf-8"],f=function(){function e(t,o){if(r(this,e),wx.j("khH"),this.encoding="utf-8",this.fatal=!1,this.ignoreBOM=!1,t&&-1===c.indexOf(t.toLowerCase()))throw new RangeError("Failed to construct 'TextDecoder': The encoding label provided ('".concat(t,"') is invalid."));if(o){if(o.fatal)throw new Error("Failed to construct 'TextDecoder': the 'fatal' option is unsupported.");if(o.ignoreBOM)throw new Error("Failed to construct 'TextDecoder': the 'ignoreBOM' option is unsupported.")}}return t(e,[{key:"decode",value:function(e,r){if(wx.j("WMz"),r&&r.stream)throw new Error("Failed to decode: the 'stream' option is unsupported.");var t=e&&e.buffer||e,c=a.call(t);if(c!==n&&c!==i&&void 0!==e)throw TypeError("Failed to execute 'decode' on 'TextDecoder': The provided value is not of type '(ArrayBuffer or ArrayBufferView)'");for(var f=new Uint8Array(t),u="",l=0,s=0|f.length;l<s;l=l+32768|0)u+=o.apply(0,f.subarray(l,l+32768|0));return u.replace(/[\xc0-\xff][\x80-\xbf]+|[\x80-\xff]/g,d)}},{key:"toString",value:function(){return wx.j("2WC"),"[object TextDecoder]"}}]),e}();"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(f.prototype,Symbol.toStringTag,{value:"TextDecoder"}),e=f}else e=TextDecoder;exports.default=e,module.exports=exports.default;
},{isPage:false,isComponent:false,currentFile:'pages/wenDao/miniprogram-text-decoder.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/wenDao/sendService.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.aiStreamService=function(e,t,c,s){wx.j("FkK");var x=u(),l=d();a++;var f=e.asr,p=e.lat,w=e.lon,g=e.cityId;console.log("gs_wendaodialog_load_content",{asr:f,callid:x,requestid:l,inputtype:"text",sendtype:t}),o.cwx.sendUbtByPage.ubtTrace("gs_wendaodialog_load_content",{asr:f,callid:x,requestid:l,inputtype:"text",sendtype:t});var j={callId:x,reqUuid:l,sourceFrom:"wechat",clientId:o.cwx.clientID||"",extMap:{},configInfo:{modelType:0},locationInfo:{cityId:g,coordinateType:"GCJ02",districtId:0,latitude:p,longitude:w},textSource:"textTyping",asr:f};j.head=i.default.createDataHead();var I=wx.request({url:"https://ws-wendao-stream.ctrip.com/stream_main",enableChunked:!0,method:"POST",timeout:9e4,data:j,success:function(e){wx.j("3NW"),console.log("success====",e.data)},fail:function(e){wx.j("zI3"),s(e)},complete:function(e){wx.j("5nJ"),console.log("请求完成:",e);e.data;200!=e.statusCode&&s(e)}}),v="";I.onChunkReceived((function(e){wx.j("dAI");var t=e.data,o=new r.default("utf-8").decode(t);v+=o;for(var i,a=/^data:.*\n\n/;i=v.match(a);){var u=i[0],d=u.replace(/^data:(.*)\n\n/g,"$1"),s=JSON.parse(d);if(s&&s.botActions&&s.botActions.length>0){var f=s.botActions[0].content;if(f&&f.length>0){var p=n(n({},f[0]),{},{callId:x,reqUuid:l});c(p,"1"===s.interruptibility||"2"===s.interruptibility)}}v=v.substring(u.length)}}))},exports.feedbackService=function(e,t,n){wx.j("eku");var i={callId:e,reqUuid:t,clientId:o.cwx.clientID||"",extMap:{},locationInfo:{cityId:0,coordinateType:"0",districtId:0,latitude:"0.000000",longitude:"0.000000"},textSource:"textTyping",userActions:[{action:"JudgeSatisfied",content:n}]};console.log("judgeSatisfied===",i),o.cwx.request({url:"/restapi/soa2/31262/json/judgeSatisfied",data:i,success:function(e){wx.j("WwF");e.data,e.statusCode;console.log("judgeSatisfied====",e)},fail:function(e){}})},exports.getCurrentReqId=d,exports.getCurrentUUID=u,exports.getTipRecommend=function(e){return wx.j("9bw"),new Promise((function(t,i){wx.j("TNC"),function(e,t,i,r){wx.j("tcY");var a=t.lat,c=t.lon,s=t.cityId,x=u(),l=d(),f=n({sourceFrom:"wechat",callId:x,clientId:o.cwx.clientID||"",extMap:{},locationInfo:{cityId:s,coordinateType:"GCJ02",districtId:0,latitude:a,longitude:c},reqUuid:l},t);o.cwx.request({url:"/restapi/soa2/31262/json/"+e,data:f,success:function(e){wx.j("fri");var t=e.data;200==e.statusCode&&t.botActions&&t.botActions.length>0?i(t.botActions[0]):r(null)},fail:function(e){wx.j("CjO"),r(e)}})}("prologue",e,(function(e){var n=e.content;wx.j("OL8"),n&&n.length>0?t(n[0]):i()}),(function(e){wx.j("p1Y"),i(e)}))}))},exports.resetServerID=function(){wx.j("HT4"),t=c(),a=3};var t,n=require("../../@babel/runtime/helpers/objectSpread2"),o=require("../../cwx/cwx.js"),i=e(require("../../cwx/ext/cwx.requestUtils.js")),r=e(require("./miniprogram-text-decoder")),a=2;function c(){wx.j("ePS");var e=(new Date).getTime();return"xxcxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(t){wx.j("UEO");var n=(e+16*Math.random())%16|0;return e=Math.floor(e/16),("x"===t?n:3&n|8).toString(16)}))}function u(){return wx.j("ULp"),t||(t=c()),t}function d(){return wx.j("WZU"),"".concat(t,"-").concat(a)}
},{isPage:false,isComponent:false,currentFile:'pages/wenDao/sendService.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/wenDao/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.gotoPage=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";wx.j("X2b"),console.log("gotoPage:",r);var t=n(r);if(t){var o=e.cwx.canIUse("web-view");if(0==t.toLowerCase().indexOf("http")&&o){var a=t.replace(/[\u4e00-\u9fa5]+/g,(function(e){return wx.j("0WS"),encodeURIComponent(e)}));e.cwx.component.cwebview({data:{url:encodeURIComponent(a),needLogin:!1}})}else e.cwx.navigateTo({url:t})}},exports.markdownToWxml=function(e,r){if(wx.j("aRJ"),!e)return e;r&&(e=e.replace(/<([^(<|>)]+)>/g,(function(e,r,n){return wx.j("h1w"),r})));return e=(e=(e=(e=(e=function(e){wx.j("P7g");var r=e.match(/^\d+\..*/gm);if(!r)return e;for(var n="",t="",o=0;o<r.length;o++){var a=r[o];if(0==a.indexOf("1.")||o==r.length-1){var i=a.replace(/^(\d+)\. (.*)$/gm,"<li>$2</li>"),c=o==r.length-1;if(c&&(t+=i,n+=a),n.length>0){var l="<ol>"+t+"</ol>";e=e.replace(n,l),c||(t=i,n=a+"\n")}else c||(t+=i,n+=a+"\n")}else{var g=a.replace(/^(\d+)\. (.*)$/gm,"<li>$2</li>");t+=g,n+=a+"\n"}}return e}(e=e.replace(/(#+)(.*)/g,(function(e,r,n){wx.j("zfs");var t=r.length;return"<h".concat(t,">").concat(n.trim(),"</h").concat(t,">")})))).replace(/\*\*(.*?)\*\*/g,"<strong>$1</strong>")).replace(/_(.*)_/g,"<em>$1</em>")).replace(/\n/g,"<br/>")).replace(/^\d+\..*$(?:\n {2}.*)*/gm)},exports.replacePoi=function(e){if(wx.j("tVA"),!e)return e;var n=e.match(/<.*?>/g);if(!n)return e;for(var t=e,o=0;o<n.length;o++){var a=n[o];if(r.indexOf(a)<0){var i=a.replace(/^<|>$/g,""),c='<a style="color:#0066f6;text-decoration:none" id="#" data-keyword="'+i+'"><img style="position:relative;top:1px;margin-right:1px" width="13px" height="13px" src="https://images3.c-ctrip.com/search/ai/ai_location.png"></img>'+i+"</a>";t=t.replace(a,c)}}return t};var e=require("../../cwx/cwx.js"),r=["<br/>","<strong>","</strong>","<li>","</li>","<ol>","</ol>","<em>","</em>","<h3>","</h3>"];function n(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return wx.j("NhY"),e?e.indexOf("http")<0?0==e.indexOf("/")?e:"/"+e:e:""}
},{isPage:false,isComponent:false,currentFile:'pages/wenDao/util.js'});$gwx49_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_0 || [];
function gz$gwx49_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([a,[3,'height: '],[[7],[3,'windowHeight']],[3,'px;']])
Z([3,'dragEnd'])
Z([3,'dragMove'])
Z([a,[3,'message-list '],[[2,'?:'],[[7],[3,'showStopBtn']],[1,'message-list-show-stop'],[1,'']]])
Z([1,true])
Z(z[5])
Z([3,'message-list'])
Z([[7],[3,'scrollTop']])
Z([3,'list-content'])
Z(z[9])
Z([[7],[3,'tipRecommend']])
Z([3,'clickTip'])
Z(z[11])
Z([[7],[3,'messages']])
Z([3,'item'])
Z([[6],[[7],[3,'item']],[3,'isSeparate']])
Z([3,'SeparateItem'])
Z([3,'autoScroll'])
Z([3,'clickItem'])
Z([3,'retry'])
Z([3,'typingStatus'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'messages']],[3,'length']],[1,1]]],[1,'last-item'],[1,'']])
Z([[7],[3,'item']])
Z([[7],[3,'showStopBtn']])
Z(z[17])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_1
}
function gz$gwx49_XC_0_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_2)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_2
__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_2);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_2
}
function gz$gwx49_XC_0_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_3)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_3
__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickItem'])
Z([3,'card-bg-all'])
Z([[6],[[7],[3,'itemData']],[3,'templateName']])
Z([[10],[[7],[3,'itemData']]])
Z(z[2])
Z([3,'AIHotelCard'])
Z([3,'card-bg'])
Z([[7],[3,'topLeftTag']])
Z([[6],[[7],[3,'productInfo']],[3,'hotelPosition']])
Z([[6],[[7],[3,'productInfo']],[3,'displayPrice']])
Z([[2,'&&'],[[6],[[7],[3,'productInfo']],[3,'deletePrice']],[[2,'>'],[[6],[[6],[[7],[3,'productInfo']],[3,'deletePrice']],[3,'length']],[1,1]]])
Z([3,'AIPoiCard'])
Z(z[6])
Z(z[7])
Z([[6],[[7],[3,'productInfo']],[3,'poiPosition']])
Z([3,'content-1'])
Z([[6],[[7],[3,'productInfo']],[3,'star']])
Z([[6],[[7],[3,'productInfo']],[3,'rankingName']])
Z([[6],[[7],[3,'productInfo']],[3,'hotScore']])
Z([3,'AITravelPhotoCard'])
Z(z[6])
Z(z[7])
Z([[6],[[7],[3,'productInfo']],[3,'nickName']])
Z([3,'AIDestinationCard'])
Z([3,'card-bg destination'])
Z([3,'des-content'])
Z([[6],[[7],[3,'productInfo']],[3,'liveStatus']])
Z([[6],[[7],[3,'productInfo']],[3,'content']])
Z([[6],[[7],[3,'productInfo']],[3,'displayTag']])
Z([[6],[[7],[3,'productInfo']],[3,'destinationChildProductList']])
Z([3,'AIRouteCard'])
Z(z[6])
Z([[6],[[7],[3,'productInfo']],[3,'routeType']])
Z(z[18])
Z([3,'AIRankingCard'])
Z(z[34])
Z([3,'AICardBase'])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_3);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_3
}
function gz$gwx49_XC_0_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_4)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_4
__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'conversation_bg'])
Z([3,'response'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'itemData']],[3,'status']],[1,1]],[[2,'==='],[[6],[[7],[3,'itemData']],[3,'status']],[1,0]]],[[7],[3,'replyText']]])
Z([3,'reply_wrapper'])
Z([[2,'==='],[[6],[[7],[3,'itemData']],[3,'status']],[1,1]])
Z([[2,'==='],[[6],[[7],[3,'itemData']],[3,'status']],[1,0]])
Z([[7],[3,'replyText']])
Z([3,'padding: 8px'])
Z([[2,'!'],[[7],[3,'showPoi']]])
Z([3,'linktap'])
Z(z[6])
Z([1,false])
Z(z[9])
Z([1,true])
Z([[2,'=='],[[6],[[7],[3,'itemData']],[3,'status']],[1,2]])
Z([[6],[[6],[[7],[3,'itemData']],[3,'extMap']],[3,'wenxin_government']])
Z(z[4])
Z([[2,'==='],[[6],[[7],[3,'itemData']],[3,'status']],[1,5]])
Z([[6],[[7],[3,'itemData']],[3,'autoUrlJump']])
Z(z[5])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'itemData']],[3,'status']],[1,2]],[[2,'>'],[[6],[[6],[[7],[3,'itemData']],[3,'cardsInfo']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'itemData']],[3,'cardsInfo']])
Z([3,'*this'])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_4);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_4
}
function gz$gwx49_XC_0_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_5)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_5
__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'_root '],[[2,'?:'],[[7],[3,'selectable']],[1,'_select'],[1,'']]])
Z([[7],[3,'containerStyle']])
Z([[2,'!'],[[6],[[7],[3,'nodes']],[1,0]]])
Z([3,'_add'])
Z([[7],[3,'nodes']])
Z([3,'_root'])
Z([[4],[[5],[[5],[[5],[[5],[[5],[[7],[3,'lazyLoad']]],[[7],[3,'loadingImg']]],[[7],[3,'errorImg']]],[[7],[3,'showImgMenu']]],[[7],[3,'selectable']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_5);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_5
}
function gz$gwx49_XC_0_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_6)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_6
__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'el'])
Z([[2,'==='],[[6],[[7],[3,'n']],[3,'name']],[1,'img']])
Z([[6],[[7],[3,'n']],[3,'t']])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'opts']],[1,1]],[[2,'!'],[[6],[[7],[3,'ctrl']],[[7],[3,'i']]]]],[[2,'<'],[[6],[[7],[3,'ctrl']],[[7],[3,'i']]],[1,0]]])
Z([[6],[[7],[3,'n']],[3,'text']])
Z([[2,'==='],[[6],[[7],[3,'n']],[3,'name']],[1,'br']])
Z([[2,'==='],[[6],[[7],[3,'n']],[3,'name']],[1,'a']])
Z([3,'linkTap'])
Z([a,[[2,'?:'],[[6],[[6],[[7],[3,'n']],[3,'attrs']],[3,'href']],[1,'_a '],[1,'']],[[6],[[6],[[7],[3,'n']],[3,'attrs']],[3,'class']]])
Z([[7],[3,'i']])
Z([3,'_hover'])
Z([[6],[[6],[[7],[3,'n']],[3,'attrs']],[3,'id']])
Z([a,[3,'display:inline;'],[[6],[[6],[[7],[3,'n']],[3,'attrs']],[3,'style']]])
Z([[6],[[7],[3,'n']],[3,'children']])
Z([[7],[3,'opts']])
Z([3,'display:inherit'])
Z([[2,'==='],[[6],[[7],[3,'n']],[3,'name']],[1,'video']])
Z([[2,'==='],[[6],[[7],[3,'n']],[3,'name']],[1,'audio']])
Z([3,'i1'])
Z([3,'n1'])
Z([[7],[3,'childs']])
Z(z[18])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'n1']],[3,'c']]],[[2,'||'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'n1']],[3,'children']]],[[2,'==='],[[6],[[7],[3,'n1']],[3,'name']],[1,'a']]],[[2,'!'],[[12],[[7],[3,'isInline']],[[5],[[5],[[6],[[7],[3,'n1']],[3,'name']]],[[6],[[6],[[7],[3,'n1']],[3,'attrs']],[3,'style']]]]]]])
Z([[9],[[9],[[9],[[8],'n',[[7],[3,'n1']]],[[8],'i',[[2,'+'],[1,''],[[7],[3,'i1']]]]],[[8],'opts',[[7],[3,'opts']]]],[[8],'ctrl',[[7],[3,'ctrl']]]])
Z(z[0])
Z([3,'i2'])
Z([3,'n2'])
Z([[6],[[7],[3,'n1']],[3,'children']])
Z(z[25])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'n2']],[3,'c']]],[[2,'||'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'n2']],[3,'children']]],[[2,'==='],[[6],[[7],[3,'n2']],[3,'name']],[1,'a']]],[[2,'!'],[[12],[[7],[3,'isInline']],[[5],[[5],[[6],[[7],[3,'n2']],[3,'name']]],[[6],[[6],[[7],[3,'n2']],[3,'attrs']],[3,'style']]]]]]])
Z([[9],[[9],[[9],[[8],'n',[[7],[3,'n2']]],[[8],'i',[[2,'+'],[[2,'+'],[[7],[3,'i1']],[1,'_']],[[7],[3,'i2']]]]],[[8],'opts',[[7],[3,'opts']]]],[[8],'ctrl',[[7],[3,'ctrl']]]])
Z(z[0])
Z([3,'i3'])
Z([3,'n3'])
Z([[6],[[7],[3,'n2']],[3,'children']])
Z(z[32])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'n3']],[3,'c']]],[[2,'||'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'n3']],[3,'children']]],[[2,'==='],[[6],[[7],[3,'n3']],[3,'name']],[1,'a']]],[[2,'!'],[[12],[[7],[3,'isInline']],[[5],[[5],[[6],[[7],[3,'n3']],[3,'name']]],[[6],[[6],[[7],[3,'n3']],[3,'attrs']],[3,'style']]]]]]])
Z([[9],[[9],[[9],[[8],'n',[[7],[3,'n3']]],[[8],'i',[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[7],[3,'i1']],[1,'_']],[[7],[3,'i2']]],[1,'_']],[[7],[3,'i3']]]]],[[8],'opts',[[7],[3,'opts']]]],[[8],'ctrl',[[7],[3,'ctrl']]]])
Z(z[0])
Z([3,'i4'])
Z([3,'n4'])
Z([[6],[[7],[3,'n3']],[3,'children']])
Z(z[39])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'n4']],[3,'c']]],[[2,'||'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'n4']],[3,'children']]],[[2,'==='],[[6],[[7],[3,'n4']],[3,'name']],[1,'a']]],[[2,'!'],[[12],[[7],[3,'isInline']],[[5],[[5],[[6],[[7],[3,'n4']],[3,'name']]],[[6],[[6],[[7],[3,'n4']],[3,'attrs']],[3,'style']]]]]]])
Z([[9],[[9],[[9],[[8],'n',[[7],[3,'n4']]],[[8],'i',[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[7],[3,'i1']],[1,'_']],[[7],[3,'i2']]],[1,'_']],[[7],[3,'i3']]],[1,'_']],[[7],[3,'i4']]]]],[[8],'opts',[[7],[3,'opts']]]],[[8],'ctrl',[[7],[3,'ctrl']]]])
Z(z[0])
Z([3,'i5'])
Z([3,'n5'])
Z([[6],[[7],[3,'n4']],[3,'children']])
Z(z[46])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'n5']],[3,'c']]],[[2,'||'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'n5']],[3,'children']]],[[2,'==='],[[6],[[7],[3,'n5']],[3,'name']],[1,'a']]],[[2,'!'],[[12],[[7],[3,'isInline']],[[5],[[5],[[6],[[7],[3,'n5']],[3,'name']]],[[6],[[6],[[7],[3,'n5']],[3,'attrs']],[3,'style']]]]]]])
Z([[9],[[9],[[9],[[8],'n',[[7],[3,'n5']]],[[8],'i',[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[2,'+'],[[7],[3,'i1']],[1,'_']],[[7],[3,'i2']]],[1,'_']],[[7],[3,'i3']]],[1,'_']],[[7],[3,'i4']]],[1,'_']],[[7],[3,'i5']]]]],[[8],'opts',[[7],[3,'opts']]]],[[8],'ctrl',[[7],[3,'ctrl']]]])
Z(z[0])
Z([[6],[[7],[3,'n5']],[3,'children']])
Z([a,[3,'_'],[[6],[[7],[3,'n5']],[3,'name']],[3,' '],[[6],[[6],[[7],[3,'n5']],[3,'attrs']],[3,'class']]])
Z([[6],[[6],[[7],[3,'n5']],[3,'attrs']],[3,'id']])
Z(z[14])
Z([[6],[[6],[[7],[3,'n5']],[3,'attrs']],[3,'style']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_0_6);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_0_6
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_0=true;
var x=['./pages/wenDao/aiView/index.wxml','./pages/wenDao/component/HeaderTip/HeaderTip.wxml','./pages/wenDao/component/cardItem/CardItem.wxml','./pages/wenDao/component/conversationItem/ConversationItem.wxml','./pages/wenDao/component/mp-html/index.wxml','./pages/wenDao/component/mp-html/node/node.wxml'];d_[x[0]]={}
d_[x[0]]["SeparateItem"]=function(e,s,r,gg){
var z=gz$gwx49_XC_0_1()
var b=x[0]+':SeparateItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/wenDao/aiView/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_0_1()
var oB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oD=_mz(z,'scroll-view',['scrollY',-1,'binddragend',2,'binddragging',1,'class',2,'enablePassive',3,'enhanced',4,'id',5,'scrollTop',6],[],e,s,gg)
var fE=_mz(z,'view',['class',9,'id',1],[],e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,11,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'header-tip',['bind:clickTip',12,'itemData',1],[],e,s,gg)
_(cF,hG)
}
var oH=_v()
_(fE,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
if(_oz(z,16,lK,oJ,gg)){eN.wxVkey=1
var bO=_v()
_(eN,bO)
var oP=_oz(z,17,lK,oJ,gg)
var xQ=_gd(x[0],oP,e_,d_)
if(xQ){
var oR={}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[0],20,58)
}
else{eN.wxVkey=2
var fS=_mz(z,'conversation-item',['bind:autoScroll',18,'bind:clickItem',1,'bind:retry',2,'bind:typingStatus',3,'id',4,'itemData',5],[],lK,oJ,gg)
_(eN,fS)
}
eN.wxXCkey=1
eN.wxXCkey=3
return aL
}
oH.wxXCkey=4
_2z(z,14,cI,e,s,gg,oH,'item','index','item')
cF.wxXCkey=1
cF.wxXCkey=3
_(oD,fE)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,24,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx49_XC_0_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["AIHotelCard"]=function(e,s,r,gg){
var z=gz$gwx49_XC_0_3()
var b=x[2]+':AIHotelCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/wenDao/component/cardItem/CardItem.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',6,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,9,e,s,gg)){fE.wxVkey=1
var cF=_v()
_(fE,cF)
if(_oz(z,10,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["AIPoiCard"]=function(e,s,r,gg){
var z=gz$gwx49_XC_0_3()
var b=x[2]+':AIPoiCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/wenDao/component/cardItem/CardItem.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',12,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,13,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,14,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',15,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,16,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(fE,hG)
if(_oz(z,17,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(fE,oH)
if(_oz(z,18,e,s,gg)){oH.wxVkey=1
}
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
_(oB,fE)
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["AITravelPhotoCard"]=function(e,s,r,gg){
var z=gz$gwx49_XC_0_3()
var b=x[2]+':AITravelPhotoCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/wenDao/component/cardItem/CardItem.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',20,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,21,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,22,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["AIDestinationCard"]=function(e,s,r,gg){
var z=gz$gwx49_XC_0_3()
var b=x[2]+':AIDestinationCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/wenDao/component/cardItem/CardItem.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',24,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',25,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,26,e,s,gg)){fE.wxVkey=1
var hG=_v()
_(fE,hG)
if(_oz(z,27,e,s,gg)){hG.wxVkey=1
}
hG.wxXCkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,28,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,29,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["AIRouteCard"]=function(e,s,r,gg){
var z=gz$gwx49_XC_0_3()
var b=x[2]+':AIRouteCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/wenDao/component/cardItem/CardItem.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',31,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,32,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,33,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["AIRankingCard"]=function(e,s,r,gg){
var z=gz$gwx49_XC_0_3()
var b=x[2]+':AIRankingCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/wenDao/component/cardItem/CardItem.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["AIRankingCard"]=function(e,s,r,gg){
var z=gz$gwx49_XC_0_3()
var b=x[2]+':AIRankingCard'
r.wxVkey=b
gg.f=$gdc(f_["./pages/wenDao/component/cardItem/CardItem.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["AICardBase"]=function(e,s,r,gg){
var z=gz$gwx49_XC_0_3()
var b=x[2]+':AICardBase'
r.wxVkey=b
gg.f=$gdc(f_["./pages/wenDao/component/cardItem/CardItem.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx49_XC_0_3()
var oV=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,2,e,s,gg)){cW.wxVkey=1
var oX=_v()
_(cW,oX)
var lY=_oz(z,4,e,s,gg)
var aZ=_gd(x[2],lY,e_,d_)
if(aZ){
var t1=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
oX.wxXCkey=3
aZ(t1,t1,oX,gg)
gg.f=cur_globalf
}
else _w(lY,x[2],4,49)
}
cW.wxXCkey=1
_(r,oV)
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
var m3=function(e,s,r,gg){
var z=gz$gwx49_XC_0_4()
var b3=_n('view')
_rz(z,b3,'class',0,e,s,gg)
var x5=_n('view')
_rz(z,x5,'class',1,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,2,e,s,gg)){o6.wxVkey=1
var cAB=_n('view')
_rz(z,cAB,'class',3,e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,4,e,s,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(cAB,lCB)
if(_oz(z,5,e,s,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(cAB,aDB)
if(_oz(z,6,e,s,gg)){aDB.wxVkey=1
var tEB=_n('view')
_rz(z,tEB,'style',7,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,8,e,s,gg)){eFB.wxVkey=1
}
else{eFB.wxVkey=2
var oHB=_mz(z,'mp-html',['bindlinktap',9,'content',1,'copyLink',2,'linktap',3,'useAnchor',4],[],e,s,gg)
_(eFB,oHB)
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,14,e,s,gg)){bGB.wxVkey=1
var xIB=_v()
_(bGB,xIB)
if(_oz(z,15,e,s,gg)){xIB.wxVkey=1
}
xIB.wxXCkey=1
}
eFB.wxXCkey=1
eFB.wxXCkey=3
bGB.wxXCkey=1
_(aDB,tEB)
}
oBB.wxXCkey=1
lCB.wxXCkey=1
aDB.wxXCkey=1
aDB.wxXCkey=3
_(o6,cAB)
}
var f7=_v()
_(x5,f7)
if(_oz(z,16,e,s,gg)){f7.wxVkey=1
}
var c8=_v()
_(x5,c8)
if(_oz(z,17,e,s,gg)){c8.wxVkey=1
}
var h9=_v()
_(x5,h9)
if(_oz(z,18,e,s,gg)){h9.wxVkey=1
}
var o0=_v()
_(x5,o0)
if(_oz(z,19,e,s,gg)){o0.wxVkey=1
}
o6.wxXCkey=1
o6.wxXCkey=3
f7.wxXCkey=1
c8.wxXCkey=1
h9.wxXCkey=1
o0.wxXCkey=1
_(b3,x5)
var o4=_v()
_(b3,o4)
if(_oz(z,20,e,s,gg)){o4.wxVkey=1
var oJB=_v()
_(o4,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_n('card-item')
_rz(z,oPB,'itemData',23,hMB,cLB,gg)
_(oNB,oPB)
return oNB
}
oJB.wxXCkey=4
_2z(z,21,fKB,e,s,gg,oJB,'item','index','*this')
}
o4.wxXCkey=1
o4.wxXCkey=3
_(r,b3)
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
var m4=function(e,s,r,gg){
var z=gz$gwx49_XC_0_5()
var aRB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,2,e,s,gg)){tSB.wxVkey=1
var eTB=_n('slot')
_(tSB,eTB)
}
var bUB=_mz(z,'node',['catchadd',3,'childs',1,'id',2,'opts',3],[],e,s,gg)
_(aRB,bUB)
tSB.wxXCkey=1
_(r,aRB)
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["el"]=function(e,s,r,gg){
var z=gz$gwx49_XC_0_6()
var b=x[5]+':el'
r.wxVkey=b
gg.f=$gdc(f_["./pages/wenDao/component/mp-html/node/node.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
else{xC.wxVkey=2
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
}
xC.wxXCkey=1
}
else if(_oz(z,4,e,s,gg)){oB.wxVkey=2
}
else if(_oz(z,5,e,s,gg)){oB.wxVkey=3
}
else if(_oz(z,6,e,s,gg)){oB.wxVkey=4
var fE=_mz(z,'view',['catchtap',7,'class',1,'data-i',2,'hoverClass',3,'id',4,'style',5],[],e,s,gg)
var cF=_mz(z,'node',['childs',13,'opts',1,'style',2],[],e,s,gg)
_(fE,cF)
_(oB,fE)
}
else if(_oz(z,16,e,s,gg)){oB.wxVkey=5
}
else if(_oz(z,17,e,s,gg)){oB.wxVkey=6
}
else{oB.wxVkey=7
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx49_XC_0_6()
var xWB=_v()
_(r,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_v()
_(h1B,c3B)
if(_oz(z,22,cZB,fYB,gg)){c3B.wxVkey=1
var o4B=_v()
_(c3B,o4B)
var l5B=_oz(z,24,cZB,fYB,gg)
var a6B=_gd(x[5],l5B,e_,d_)
if(a6B){
var t7B=_1z(z,23,cZB,fYB,gg) || {}
var cur_globalf=gg.f
o4B.wxXCkey=3
a6B(t7B,t7B,o4B,gg)
gg.f=cur_globalf
}
else _w(l5B,x[5],1,2438)
}
else{c3B.wxVkey=2
var e8B=_v()
_(c3B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_v()
_(oBC,cDC)
if(_oz(z,29,xAC,o0B,gg)){cDC.wxVkey=1
var hEC=_v()
_(cDC,hEC)
var oFC=_oz(z,31,xAC,o0B,gg)
var cGC=_gd(x[5],oFC,e_,d_)
if(cGC){
var oHC=_1z(z,30,xAC,o0B,gg) || {}
var cur_globalf=gg.f
hEC.wxXCkey=3
cGC(oHC,oHC,hEC,gg)
gg.f=cur_globalf
}
else _w(oFC,x[5],1,2766)
}
else{cDC.wxVkey=2
var lIC=_v()
_(cDC,lIC)
var aJC=function(eLC,tKC,bMC,gg){
var xOC=_v()
_(bMC,xOC)
if(_oz(z,36,eLC,tKC,gg)){xOC.wxVkey=1
var oPC=_v()
_(xOC,oPC)
var fQC=_oz(z,38,eLC,tKC,gg)
var cRC=_gd(x[5],fQC,e_,d_)
if(cRC){
var hSC=_1z(z,37,eLC,tKC,gg) || {}
var cur_globalf=gg.f
oPC.wxXCkey=3
cRC(hSC,hSC,oPC,gg)
gg.f=cur_globalf
}
else _w(fQC,x[5],1,3098)
}
else{xOC.wxVkey=2
var oTC=_v()
_(xOC,oTC)
var cUC=function(lWC,oVC,aXC,gg){
var eZC=_v()
_(aXC,eZC)
if(_oz(z,43,lWC,oVC,gg)){eZC.wxVkey=1
var b1C=_v()
_(eZC,b1C)
var o2C=_oz(z,45,lWC,oVC,gg)
var x3C=_gd(x[5],o2C,e_,d_)
if(x3C){
var o4C=_1z(z,44,lWC,oVC,gg) || {}
var cur_globalf=gg.f
b1C.wxXCkey=3
x3C(o4C,o4C,b1C,gg)
gg.f=cur_globalf
}
else _w(o2C,x[5],1,3437)
}
else{eZC.wxVkey=2
var f5C=_v()
_(eZC,f5C)
var c6C=function(o8C,h7C,c9C,gg){
var lAD=_v()
_(c9C,lAD)
if(_oz(z,50,o8C,h7C,gg)){lAD.wxVkey=1
var aBD=_v()
_(lAD,aBD)
var tCD=_oz(z,52,o8C,h7C,gg)
var eDD=_gd(x[5],tCD,e_,d_)
if(eDD){
var bED=_1z(z,51,o8C,h7C,gg) || {}
var cur_globalf=gg.f
aBD.wxXCkey=3
eDD(bED,bED,aBD,gg)
gg.f=cur_globalf
}
else _w(tCD,x[5],1,3783)
}
else{lAD.wxVkey=2
var oFD=_mz(z,'node',['childs',53,'class',1,'id',2,'opts',3,'style',4],[],o8C,h7C,gg)
_(lAD,oFD)
}
lAD.wxXCkey=1
lAD.wxXCkey=3
return c9C
}
f5C.wxXCkey=4
_2z(z,48,c6C,lWC,oVC,gg,f5C,'n5','i5','i5')
}
eZC.wxXCkey=1
eZC.wxXCkey=3
return aXC
}
oTC.wxXCkey=4
_2z(z,41,cUC,eLC,tKC,gg,oTC,'n4','i4','i4')
}
xOC.wxXCkey=1
xOC.wxXCkey=3
return bMC
}
lIC.wxXCkey=4
_2z(z,34,aJC,xAC,o0B,gg,lIC,'n3','i3','i3')
}
cDC.wxXCkey=1
cDC.wxXCkey=3
return oBC
}
e8B.wxXCkey=4
_2z(z,27,b9B,cZB,fYB,gg,e8B,'n2','i2','i2')
}
c3B.wxXCkey=1
c3B.wxXCkey=3
return h1B
}
xWB.wxXCkey=4
_2z(z,20,oXB,e,s,gg,xWB,'n1','i1','i1')
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/wenDao/aiView/index.wxml'] = [$gwx49_XC_0, './pages/wenDao/aiView/index.wxml'];else __wxAppCode__['pages/wenDao/aiView/index.wxml'] = $gwx49_XC_0( './pages/wenDao/aiView/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/wenDao/component/HeaderTip/HeaderTip.wxml'] = [$gwx49_XC_0, './pages/wenDao/component/HeaderTip/HeaderTip.wxml'];else __wxAppCode__['pages/wenDao/component/HeaderTip/HeaderTip.wxml'] = $gwx49_XC_0( './pages/wenDao/component/HeaderTip/HeaderTip.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/wenDao/component/cardItem/CardItem.wxml'] = [$gwx49_XC_0, './pages/wenDao/component/cardItem/CardItem.wxml'];else __wxAppCode__['pages/wenDao/component/cardItem/CardItem.wxml'] = $gwx49_XC_0( './pages/wenDao/component/cardItem/CardItem.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/wenDao/component/conversationItem/ConversationItem.wxml'] = [$gwx49_XC_0, './pages/wenDao/component/conversationItem/ConversationItem.wxml'];else __wxAppCode__['pages/wenDao/component/conversationItem/ConversationItem.wxml'] = $gwx49_XC_0( './pages/wenDao/component/conversationItem/ConversationItem.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/wenDao/component/mp-html/index.wxml'] = [$gwx49_XC_0, './pages/wenDao/component/mp-html/index.wxml'];else __wxAppCode__['pages/wenDao/component/mp-html/index.wxml'] = $gwx49_XC_0( './pages/wenDao/component/mp-html/index.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/wenDao/component/mp-html/node/node.wxml'] = [$gwx49_XC_0, './pages/wenDao/component/mp-html/node/node.wxml'];else __wxAppCode__['pages/wenDao/component/mp-html/node/node.wxml'] = $gwx49_XC_0( './pages/wenDao/component/mp-html/node/node.wxml' );
	;__wxRoute = "pages/wenDao/component/HeaderTip/HeaderTip";__wxRouteBegin = true;__wxAppCurrentFile__="pages/wenDao/component/HeaderTip/HeaderTip.js";define("pages/wenDao/component/HeaderTip/HeaderTip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{itemData:{type:Object,value:{}}},data:{},methods:{clickTip:function(t){wx.j("oun");var e=t.currentTarget.dataset.info;this.triggerEvent("clickTip",{word:e})}}});
},{isPage:false,isComponent:true,currentFile:'pages/wenDao/component/HeaderTip/HeaderTip.js'});require("pages/wenDao/component/HeaderTip/HeaderTip.js");;__wxRoute = "pages/wenDao/component/cardItem/CardItem";__wxRouteBegin = true;__wxAppCurrentFile__="pages/wenDao/component/cardItem/CardItem.js";define("pages/wenDao/component/cardItem/CardItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../cwx/cwx.js"),t=require("../../util"),o=require("./AIRcommendModel");Component({properties:{itemData:{value:null,type:o.AIRcommendModel}},data:{},methods:{clickItem:function(o){wx.j("HLq");var d=this.data.itemData,c=void 0===d?{}:d;console.log("clickItem",c),console.log("gs_wendaodialog_click_recommend",{callid:c.callId,requestid:c.reqUuid,index:c.index,producttype:c.typeName,productid:c.productInfo.productId,productname:c.productInfo.productName}),e.cwx.sendUbtByPage.ubtTrace("gs_wendaodialog_click_recommend",{callid:c.callId,requestid:c.reqUuid,index:c.index,producttype:c.typeName,productid:c.productInfo.productId,productname:c.productInfo.productName}),(0,t.gotoPage)(c.url)},clickSubItem:function(e){wx.j("iaZ"),console.log("clickSubItem",this.data.itemData);var o=e.currentTarget.dataset.info||{};(0,t.gotoPage)(o.url)}}});
},{isPage:false,isComponent:true,currentFile:'pages/wenDao/component/cardItem/CardItem.js'});require("pages/wenDao/component/cardItem/CardItem.js");;__wxRoute = "pages/wenDao/component/conversationItem/ConversationItem";__wxRouteBegin = true;__wxAppCurrentFile__="pages/wenDao/component/conversationItem/ConversationItem.js";define("pages/wenDao/component/conversationItem/ConversationItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/interopRequireWildcard").default,e=require("../../../../cwx/cwx.js"),i=t(require("./ConversationModel")),n=require("../../sendService"),a=require("../../util");Component({properties:{itemData:{type:i.default,value:null,observer:function(t,e,n){wx.j("EkJ"),e&&console.log("==old: ".concat(e.typingIndex,",  new: ").concat(t.typingIndex)),e&&t&&(t.typingIndex=e.typingIndex),e&&e.status!==i.ReplyStatus.Loading&&!this.isTypingEnd(e)||this.handleTypingData()}}},data:{replyText:null,isTypingFinish:!1,showPoi:!1},methods:{handleTypingData:function(){var t=this;wx.j("lkI");var e=this.data.itemData;if(e.status!==i.ReplyStatus.Loading)if(this.isTypingEnd(e)||this.noNeedTyping(e))if(this.isTypingEnd(e)&&e.status===i.ReplyStatus.Ready){var n=(0,a.replacePoi)(e.showText);this.setData({replyText:n},(function(){wx.j("MzF"),t.triggerEvent("typingStatus",{isFinish:!0,itemData:e}),t.triggerEvent("autoScroll")}))}else{var l=this.getTypingText(e);if(e.status===i.ReplyStatus.Success&&(l=(0,a.replacePoi)((0,a.markdownToWxml)(e.replyOriText,!1))),this.data.replyText==l)return;this.setData({replyText:l,showPoi:!0})}else{var o=this.getTypingText(e);this.setData({replyText:o||null}),this.triggerEvent("autoScroll",{callback:function(){wx.j("Ltm"),setTimeout((function(){wx.j("pV6"),t.handleTypingData()}),30)}})}},clickItem:function(t){wx.j("08m"),this.triggerEvent("clickItem",{url:t})},jumpForMore:function(){wx.j("QE4");var t=this.data.itemData;console.log("jumpForMore:",t.url);var i=t.reqUuid,n=void 0===i?"":i,a=t.callId,l=void 0===a?"":a,o=t.showSmallText,s=void 0===o?"查看内容":o;console.log("gs_wendaodialog_click_more",{text:s,callid:l,requestid:n}),e.cwx.sendUbtByPage.ubtTrace("gs_wendaodialog_click_more",{text:s,callid:l,requestid:n}),this.clickItem(t.url)},getTypingText:function(t){var e,i,n;if(wx.j("1FJ"),t.typingIndex<(null==t||null===(e=t.showText)||void 0===e?void 0:e.length)&&t.typingIndex>1){var a=this.handleDomStr(t);if(a.length)return a}return t.typingIndex<(null==t||null===(i=t.showText)||void 0===i?void 0:i.length)&&t.typingIndex++,null==t||null===(n=t.showText)||void 0===n?void 0:n.substring(0,t.typingIndex)},handleDomStr:function(t){wx.j("Myv");var e=(null==t?void 0:t.showText)||"",i=["<br/>","<strong>","</strong>","<li>","</li>","<ol>","</ol>","<em>","</em>","<h3>","</h3>"];if("<"===e.substring(t.typingIndex,t.typingIndex+1)){for(var n,a=e.substring(t.typingIndex),l="",o=0;o<i.length;o++){var s=i[o];if(a.startsWith(s)){l=s;break}}if(l.length>0)return t.typingIndex=t.typingIndex+l.length,null==t||null===(n=t.showText)||void 0===n?void 0:n.substring(0,t.typingIndex)}return""},isTypingEnd:function(t){var e,i;return wx.j("MXf"),!(null==t||null===(e=t.showText)||void 0===e||!e.length)&&(null==t?void 0:t.typingIndex)>=(null==t||null===(i=t.showText)||void 0===i?void 0:i.length)},linktap:function(t){wx.j("Dki"),console.log("linktap===",t);var i=((null==t?void 0:t.detail)||{})["data-keyword"],n=this.data.itemData,l=((null==n?void 0:n.extMap)||{})[i];console.log("detail:",i,l);var o=n.reqUuid,s=void 0===o?"":o,r=n.callId,d=void 0===r?"":r;console.log("gs_wendaodialog_click_content",{productname:i,requestid:s,callid:d}),e.cwx.sendUbtByPage.ubtTrace("gs_wendaodialog_click_content",{productname:i,requestid:s,callid:d}),(0,a.gotoPage)(l)},noNeedTyping:function(t){wx.j("aGE");var e=t.status;return e===i.ReplyStatus.Success||e===i.ReplyStatus.Fail||e===i.ReplyStatus.Stop},clickLike:function(){wx.j("jkj"),this.handleLike(1)},clickUnLike:function(){wx.j("XbQ"),this.handleLike(2)},retry:function(){wx.j("RUg"),this.triggerEvent("retry",{askText:this.data.itemData.askText})},commentServerStr:function(t){wx.j("1Ym");return["Delete","Satisfied","NotSatisfied"][t]},handleLike:function(t){var i=this;wx.j("3cM");var a=this.data.itemData,l=this.data.itemData.commentStatus,o=!0;l>0&&l==t?(l=0,o=!1):l=t;var s="";s=1==t?o?"satisfied":"delete_satisfied":o?"unsatisfied":"delete_unsatisfied",a.commentStatus=l,console.log("gs_wendaodialog_click_feedback",{asr:a.askText,replytext:a.replyOriText,callid:a.callId,requestid:a.reqUuid,inputtype:"text",feedbacktype:s}),e.cwx.sendUbtByPage.ubtTrace("gs_wendaodialog_click_feedback",{asr:a.askText,replytext:a.replyOriText,callid:a.callId,requestid:a.reqUuid,inputtype:"text",feedbacktype:s}),this.setData({itemData:a},(function(){wx.j("OXB"),(0,n.feedbackService)(a.callId,a.reqUuid,i.commentServerStr(l))})),e.cwx.showToast({title:"感谢您的反馈！",icon:"none",duration:2e3,mask:!1})}}});
},{isPage:false,isComponent:true,currentFile:'pages/wenDao/component/conversationItem/ConversationItem.js'});require("pages/wenDao/component/conversationItem/ConversationItem.js");;__wxRoute = "pages/wenDao/component/mp-html/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/wenDao/component/mp-html/index.js";define("pages/wenDao/component/mp-html/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./parser"),t=[];Component({data:{nodes:[]},properties:{containerStyle:String,content:{type:String,value:"",observer:function(e){wx.j("MRG"),this.setContent(e)}},copyLink:{type:Boolean,value:!0},domain:String,errorImg:String,lazyLoad:Boolean,loadingImg:String,pauseVideo:{type:Boolean,value:!0},previewImg:{type:null,value:!0},scrollTable:Boolean,selectable:null,setTitle:{type:Boolean,value:!0},showImgMenu:{type:Boolean,value:!0},tagStyle:Object,useAnchor:null},created:function(){this.plugins=[];for(var e=t.length;e--;)this.plugins.push(new t[e](this))},detached:function(){this._hook("onDetached")},methods:{in:function(e,t,n){wx.j("dKp"),e&&t&&n&&(this._in={page:e,selector:t,scrollTop:n})},navigateTo:function(e,t){wx.j("6HV");var n=this;return new Promise((function(i,o){if(wx.j("CHz"),n.data.useAnchor){var a=wx.createSelectorQuery().in(n._in?n._in.page:n).select((n._in?n._in.selector:"._root")+(e?"".concat(">>>","#").concat(e):"")).boundingClientRect();n._in?a.select(n._in.selector).scrollOffset().select(n._in.selector).boundingClientRect():a.selectViewport().scrollOffset(),a.exec((function(e){if(wx.j("ISq"),e[0]){var a=e[1].scrollTop+e[0].top-(e[2]?e[2].top:0)+(t||parseInt(n.data.useAnchor)||0);n._in?n._in.page.setData(function(e,t,n){return wx.j("7Kr"),t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}({},n._in.scrollTop,a)):wx.pageScrollTo({scrollTop:a,duration:300}),i()}else o(Error("Label not found"))}))}else o(Error("Anchor is disabled"))}))},getText:function(e){wx.j("cIX");var t="";return function e(n){wx.j("9lh");for(var i=0;i<n.length;i++){var o=n[i];if("text"===o.type)t+=o.text.replace(/&amp;/g,"&");else if("br"===o.name)t+="\n";else{var a="p"===o.name||"div"===o.name||"tr"===o.name||"li"===o.name||"h"===o.name[0]&&o.name[1]>"0"&&o.name[1]<"7";a&&t&&"\n"!==t[t.length-1]&&(t+="\n"),o.children&&e(o.children),a&&"\n"!==t[t.length-1]?t+="\n":"td"!==o.name&&"th"!==o.name||(t+="\t")}}}(e||this.data.nodes),t},getRect:function(){wx.j("nUu");var e=this;return new Promise((function(t,n){wx.j("z2N"),wx.createSelectorQuery().in(e).select("._root").boundingClientRect().exec((function(e){return wx.j("XJb"),e[0]?t(e[0]):n(Error("Root label not found"))}))}))},pauseMedia:function(){wx.j("Gpe");for(var e=(this._videos||[]).length;e--;)this._videos[e].pause()},setPlaybackRate:function(e){wx.j("rj9"),this.playbackRate=e;for(var t=(this._videos||[]).length;t--;)this._videos[t].playbackRate(e)},setContent:function(t,n){wx.j("Vip");var i=this;this.imgList&&n||(this.imgList=[]),this._videos=[];var o={},a=new e(this).parse(t);if(n)for(var r=this.data.nodes.length,s=a.length;s--;)o["nodes[".concat(r+s,"]")]=a[s];else o.nodes=a;if(this.setData(o,(function(){wx.j("vaI"),i._hook("onLoad"),i.triggerEvent("load")})),this.data.lazyLoad||this.imgList._unloadimgs<this.imgList.length/2){var l=0,c=function e(t){wx.j("anc"),t&&t.height||(t={}),t.height===l?i.triggerEvent("ready",t):(l=t.height,setTimeout((function(){wx.j("CXj"),i.getRect().then(e).catch(e)}),350))};this.getRect().then(c).catch(c)}else this.imgList._unloadimgs||this.getRect().then((function(e){wx.j("N7F"),i.triggerEvent("ready",e)})).catch((function(){wx.j("qFV"),i.triggerEvent("ready",{})}))},_hook:function(e){wx.j("rlT");for(var n=t.length;n--;)this.plugins[n][e]&&this.plugins[n][e]()},_add:function(e){wx.j("vAT"),e.detail.root=this}}});
},{isPage:false,isComponent:true,currentFile:'pages/wenDao/component/mp-html/index.js'});require("pages/wenDao/component/mp-html/index.js");;__wxRoute = "pages/wenDao/component/mp-html/node/node";__wxRouteBegin = true;__wxAppCurrentFile__="pages/wenDao/component/mp-html/node/node.js";define("pages/wenDao/component/mp-html/node/node.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t,e){wx.j("LxL");var r=Object.keys(t);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(t);e&&(i=i.filter((function(e){return wx.j("NFA"),Object.getOwnPropertyDescriptor(t,e).enumerable}))),r.push.apply(r,i)}return r}function e(e){wx.j("eUa");for(var i=1;i<arguments.length;i++){var a=null!=arguments[i]?arguments[i]:{};i%2?t(Object(a),!0).forEach((function(t){wx.j("RZf"),r(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):t(Object(a)).forEach((function(t){wx.j("Uzo"),Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}function r(t,e,r){return wx.j("oKW"),e in t?Object.defineProperty(t,e,{value:r,enumerable:!0,configurable:!0,writable:!0}):t[e]=r,t}Component({data:{ctrl:{},isiOS:wx.getSystemInfoSync().system.includes("iOS")},properties:{childs:Array,opts:Array},options:{addGlobalClass:!0},attached:function(){this.triggerEvent("add",this,{bubbles:!0,composed:!0})},methods:{noop:function(){},getNode:function(t){wx.j("CLC");try{for(var e=t.split("_"),r=this.data.childs[e[0]],i=1;i<e.length;i++)r=r.children[e[i]];return r}catch(t){return{text:"",attrs:{},children:[]}}},play:function(t){wx.j("yvX");var r=t.target.dataset.i,i=this.getNode(r);if(this.root.triggerEvent("play",{source:i.name,attrs:e(e({},i.attrs),{},{src:i.src[this.data.ctrl[r]||0]})}),this.root.data.pauseVideo){for(var a=!1,o=t.target.id,s=this.root._videos.length;s--;)this.root._videos[s].id===o?a=!0:this.root._videos[s].pause();if(!a){var n=wx.createVideoContext(o,this);n.id=o,this.root.playbackRate&&n.playbackRate(this.root.playbackRate),this.root._videos.push(n)}}},imgTap:function(t){wx.j("CyI");var e=this.getNode(t.target.dataset.i);if(e.a)return this.linkTap(e.a);if(!e.attrs.ignore&&(this.root.triggerEvent("imgtap",e.attrs),this.root.data.previewImg)){var r=this.root.imgList[e.i];wx.previewImage({showmenu:this.root.data.showImgMenu,current:r,urls:this.root.imgList})}},imgLoad:function(t){wx.j("Vig");var e,i=t.target.dataset.i;this.getNode(i).w?(this.data.opts[1]&&!this.data.ctrl[i]||-1===this.data.ctrl[i])&&(e=1):e=t.detail.width,e&&this.setData(r({},"ctrl."+i,e)),this.checkReady()},checkReady:function(){wx.j("lbh");var t=this;this.root.data.lazyLoad||(this.root.imgList._unloadimgs-=1,this.root.imgList._unloadimgs||setTimeout((function(){wx.j("d1c"),t.root.getRect().then((function(e){wx.j("FFi"),t.root.triggerEvent("ready",e)})).catch((function(){wx.j("I3b"),t.root.triggerEvent("ready",{})}))}),350))},linkTap:function(t){wx.j("Tm3");var e=t.currentTarget?this.getNode(t.currentTarget.dataset.i):{},r=e.attrs||t,i=r.href;this.root.triggerEvent("linktap",Object.assign({innerText:this.root.getText(e.children||[])},r)),i&&("#"===i[0]?this.root.navigateTo(i.substring(1)).catch((function(){})):i.split("?")[0].includes("://")?this.root.data.copyLink&&wx.setClipboardData({data:i,success:function(){return wx.j("zEc"),wx.showToast({title:"链接已复制"})}}):wx.navigateTo({url:i,fail:function(){wx.j("8in"),wx.switchTab({url:i,fail:function(){}})}}))},mediaError:function(t){wx.j("E44");var e=t.target.dataset.i,i=this.getNode(e);if("video"===i.name||"audio"===i.name){var a=(this.data.ctrl[e]||0)+1;if(a>i.src.length&&(a=0),a<i.src.length)return this.setData(r({},"ctrl."+e,a))}else"img"===i.name&&(this.data.opts[2]&&this.setData(r({},"ctrl."+e,-1)),this.checkReady());this.root&&this.root.triggerEvent("error",{source:i.name,attrs:i.attrs,errMsg:t.detail.errMsg})}}});
},{isPage:false,isComponent:true,currentFile:'pages/wenDao/component/mp-html/node/node.js'});require("pages/wenDao/component/mp-html/node/node.js");;__wxRoute = "pages/wenDao/aiView/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/wenDao/aiView/index.js";define("pages/wenDao/aiView/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,e=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/toConsumableArray"),i=require("../../../cwx/cwx.js"),o=require("../sendService"),n=t(require("../component/conversationItem/ConversationModel")),s=require("../util"),r=(wx.getDeviceInfo()||{}).platform,l=wx.getWindowInfo(),c=l.screenHeight-l.safeArea.bottom,d=c>0?70:90,g=l.windowHeight-d-c,u="",h="",w=0,p="";(0,i.CPage)({pageId:"10650149474",checkPerformance:!0,dragging:!1,data:{safeBottomHeight:c,messages:[],inputMessage:"",tipRecommend:null,windowHeight:g,scrollTop:0,canAddSeparate:!1,showStopBtn:!1,inputAreaBottom:c,kbHeight:0,isIos:"ios"==r},onLoad:function(t){var e=this;this._refreshLocationInfo(),this.loadInitData(),console.log("onload:",t);var a=t.keyword,i=void 0===a?"":a;i.length>0&&this.aiRequest(i),wx.onKeyboardHeightChange((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("JN9"),e.handlekeyboardheightchange(t.height)}))},handlekeyboardheightchange:function(t){var e=this;wx.j("tWY");var a=this.data.messages,i=void 0===a?[]:a,o=g;null!=i&&i.length&&t>0&&(o=g-t+c),this.setData({inputAreaBottom:t>0?t:c,windowHeight:o,kbHeight:t},(function(){wx.j("g9l"),t>0&&e.autoScroll()}))},loadInitData:function(){var t=this;wx.j("uN7"),i.cwx.wendao||(i.cwx.wendao={}),i.cwx.wendao.tipRecommend?this.setData({tipRecommend:i.cwx.wendao.tipRecommend}):(0,o.getTipRecommend)(this.locationInfo()).then((function(e){wx.j("av2"),e&&e.text&&e.text.length&&(console.log("gs_wendaohome_view_prompt",{prompts:e.text.join("/")||""}),i.cwx.sendUbtByPage.ubtTrace("gs_wendaohome_view_prompt",{prompts:e.text.join("/")||""})),t.setData({tipRecommend:e}),i.cwx.wendao.tipRecommend=e})).catch((function(t){}))},onInput:function(t){wx.j("D88"),this.setData({inputMessage:t.detail.value.trimStart()})},inputTap:function(t){wx.j("5xp"),console.log("inputTap====="),this.data.showStopBtn&&this.showLoadingTip()},startLocation:function(){wx.j("u9s"),i.cwx.locate.startGetCtripCity((function(t){if(wx.j("9OT"),console.log("startGetCtripCity=wd=",t),!t.error){var e=t.data.CityEntities[0];e&&(u=t.data.CityLatitude,h=t.data.CityLongitude,w=e.CityID)}}),"gloablsearch-slb")},typingStatus:function(t){wx.j("rtK");var e=t.detail||{};if(console.log("typingStatus====",e.isFinish),e.isFinish){var i=this.data.messages||[];(i[i.length-1]||{}).status=n.ReplyStatus.Success,this.setData({showStopBtn:!1,messages:a(i)})}var o=e.itemData;this.autoJump(o)},autoJump:function(t){var e=this;wx.j("jzD"),t.autoUrlJump&&setTimeout((function(){wx.j("PcH");for(var i=e.data.messages,o=0;o<i.length;o++){var n=i[o];if(o==t.index){n.autoUrlJump=!1,i[o]=n,e.setData({messages:a(i)},(function(){wx.j("0Lz"),(0,s.gotoPage)(t.url)}));break}}}),3e3)},_refreshLocationInfo:function(){wx.j("EOw");var t=i.cwx.locate.getCachedGeoPoint();t&&(u=t.latitude||"",h=t.longitude||"");var e=i.cwx.locate.getCachedCtripCity();if(e&&e.data&&e.data.CityEntities&&e.data.CityEntities.length>0){var a=e.data.CityEntities[0];w=a.cityID||""}u&&h&&w||this.startLocation()},locationInfo:function(){return wx.j("sEC"),console.log("locationInfo:",u,h,w),{lat:u||"0.000000",lon:h||"0.000000",cityId:w||0}},handleStop:function(){wx.j("OBG");var t=this.data.messages||[],e=null==t?void 0:t.length;if(e>0){var o=t[e-1]||{};o.status=n.ReplyStatus.Stop,console.log("gs_wendaodialog_click_stop:",{asr:o.askText,callid:o.callid,requestid:o.requuid,inputtype:"text"}),i.cwx.sendUbtByPage.ubtTrace("gs_wendaodialog_click_stop",{asr:o.askText,callid:o.callid,requestid:o.requuid,inputtype:"text"}),this.setData({messages:a(t),showStopBtn:!1})}},lastChildData:function(){wx.j("Eka");var t=this.selectComponent("#last-item"),e=(null==t?void 0:t.data)||null;return console.log("childData==",e),e},popdownKb:function(){wx.j("Hep"),wx.hideKeyboard({complete:function(t){wx.j("Tvj"),console.log("hideKeyboard res",t)}})},listStatus:function(){wx.j("ZAP");var t=this.data,e=t.messages,a=void 0===e?[]:e,i=t.showStopBtn;return 0==a.length?0:i?2:a[a.length-1].isSeparate?3:1},openNewSession:function(){var t=this;wx.j("mCF");var e=this.listStatus();if(1==e){console.log("gs_wendaodialog_click_new"),i.cwx.sendUbtByPage.ubtTrace("gs_wendaodialog_click_new",{});var s=new n.default("");s.isSeparate=!0;var r=a(this.data.messages);this.setData({messages:[].concat(a(r),[s])},(function(){wx.j("oIt"),t.autoScroll(),(0,o.resetServerID)()}))}else{var l="";switch(e){case 0:case 3:l="当前已经是新对话了，请继续聊吧！";break;case 2:l="问道正在回答，请稍后再试";break;default:l="请稍后再试"}i.cwx.showToast({title:l,icon:"none",duration:2e3,mask:!0})}},autoScroll:function(t){var e=this;wx.j("5Ez");var a=((null==t?void 0:t.detail)||{}).callback,i=wx.createSelectorQuery();i.select("#message-list").boundingClientRect(),i.select("#list-content").boundingClientRect(),i.exec((function(t){var i,o;wx.j("JNV");var n=(null===(i=t[0])||void 0===i?void 0:i.height)||0,s=(null===(o=t[1])||void 0===o?void 0:o.height)||0;s+40>n&&!e.dragging?e.setData({scrollTop:s-n+40},(function(){wx.j("4ul"),a&&a()})):a&&a()}))},onSend:function(){wx.j("2q1"),this.aiRequest()},showLoadingTip:function(){wx.j("hyK");i.cwx.showToast({title:"小道正在努力加载中，请稍后再继续问我哦",icon:"none",duration:2e3,mask:!0})},aiRequest:function(){var t=this,s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"initiative";if(wx.j("QAj"),this.data.showStopBtn)this.showLoadingTip();else{var l=this,c=i.cwx.user.isLogin();if(console.log("hasLogin:",c),c){if(0!=s.length||0!=this.data.inputMessage.length){var d=s||this.data.inputMessage||"",g=new n.default("");g.askText=d;var u=a(this.data.messages);g.index=u.length,this.setData({messages:[].concat(a(u),[g]),inputMessage:"",showStopBtn:!0},(function(){wx.j("fMs"),t.autoScroll()})),p=d;var h=(new Date).getTime();(0,o.aiStreamService)(e({asr:d},this.locationInfo()),r,(function(e,o){wx.j("zpl");var s=(new Date).getTime(),l="middle";o?(console.log("finished==",JSON.stringify(e)),g.loadData(e,n.ReplyStatus.Ready),l="end"):(console.log("addStreamData==",e),0==g.replyOriText.length&&(l="start"),g.addStreamData(e));var c=t.data.messages;c[u.length]=g,console.log("gs_wendaodialog_load_answer",{text:g.replyOriText,asr:g.askText,servertime:s-h,phase:l,sendtype:r}),i.cwx.sendUbtByPage.ubtTrace("gs_wendaodialog_load_answer",{text:g.replyOriText,asr:g.askText,servertime:s-h,phase:l,sendtype:r}),t.setData({messages:a(c)})}),(function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("c7G");var o=(new Date).getTime();if(console.log("ai-----fail==",null==e?void 0:e.errMsg),console.log("gs_wendaodialog_load_answer",{text:"",asr:g.askText,servertime:o-h,sendtype:r,error:"".concat(null==e?void 0:e.errMsg)}),i.cwx.sendUbtByPage.ubtTrace("gs_wendaodialog_load_answer",{text:"",asr:g.askText,servertime:o-h,sendtype:r,error:"".concat(null==e?void 0:e.errMsg)}),p===g.askText){g.loadData({},n.ReplyStatus.Fail);var s=t.data.messages;s[u.length]=g,t.setData({messages:a(s),showStopBtn:!1})}}))}}else i.cwx.user.login({callback:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.j("dVk"),"0"===t.ReturnCode&&(l.loadInitData(),l.aiRequest(s))}})}},searchBtnClick:function(){wx.j("nAj"),this.aiRequest()},clickTip:function(t){wx.j("zdC");var e=t.detail||{};e.word&&(console.log("gs_wendaohome_click_prompt",{prompt:e.word||""}),i.cwx.sendUbtByPage.ubtTrace("gs_wendaohome_click_prompt",{prompt:e.word||""}),this.aiRequest(e.word,"prompt"))},clickItem:function(t){wx.j("mOs");var e=t.detail||{};e.url&&(0,s.gotoPage)(e.url)},retry:function(t){wx.j("WSd");var e=t.detail||{};console.log("gs_wendaodialog_click_retry",{asr:e.askText||"",callid:(0,o.getCurrentUUID)(),requestid:(0,o.getCurrentReqId)(),inputtype:"text"}),i.cwx.sendUbtByPage.ubtTrace("gs_wendaodialog_click_retry",{asr:e.askText||"",callid:(0,o.getCurrentUUID)(),requestid:(0,o.getCurrentReqId)(),inputtype:"text"}),this.aiRequest(e.askText)},dragMove:function(){wx.j("UC4"),this.dragging=!0},dragEnd:function(){wx.j("rfo"),this.dragging=!1}});
},{isPage:true,isComponent:true,currentFile:'pages/wenDao/aiView/index.js'});require("pages/wenDao/aiView/index.js");