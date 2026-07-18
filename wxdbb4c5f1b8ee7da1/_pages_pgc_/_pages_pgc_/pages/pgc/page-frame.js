var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/pgc/index.json'] = {"navigationBarTitleText":"视频详情","usingComponents":{"exception":"../../components/exception/index","loading":"../../components/loading/index","movie-card":"../movie/components/movieCard/_index","yoda-slider":"../../components/yoda-sdk/component/slider/slider"}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/pgc/index.wxml"]=["./footer.wxml","./pages/pgc/_news.wxml","./pages/pgc/_stardynamics.wxml",];var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35 || [];
function gz$gwx35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_1)return __WXML_GLOBAL__.ops_cached.$gwx35_1
__WXML_GLOBAL__.ops_cached.$gwx35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'news'])
Z([3,'onRedirect'])
Z([3,'container scroll-view-stats'])
Z([a,[3,'/pages/pgc/index?from\x3dpgc\x26videoId\x3d'],[[7],[3,'id']]])
Z([3,'b_movie_d77l0ai1_mc'])
Z([[9],[[8],'index',[[7],[3,'index']]],[[8],'custom',[[8],'video_id',[[7],[3,'id']]]]])
Z([3,'b_movie_d77l0ai1_mv'])
Z([3,'image'])
Z([3,'poster'])
Z([[2,'?:'],[[7],[3,'isVertical']],[1,'aspectFit'],[1,'aspectFill']])
Z([[2,'?:'],[[7],[3,'isVertical']],[[7],[3,'verticalImg']],[[7],[3,'posterUrl']]])
Z([3,'video-mask'])
Z([3,'aspectFill'])
Z([[7],[3,'posterUrl']])
Z([3,'video-shade'])
Z([3,'image-info'])
Z([3,'play-icon'])
Z(z[12])
Z([3,'https://p0.meituan.net/scarlett/e8af20ce0e85f02c2ec2458ec1d4b524614.png'])
Z([3,'play-time'])
Z([a,[[7],[3,'dur']]])
Z([3,'video-message flex-center'])
Z([3,'text text-font two-lines'])
Z([a,[[7],[3,'title']]])
Z([[7],[3,'user']])
Z([3,'video-user'])
Z([3,'avatar'])
Z([[7],[3,'userAvatar']])
Z([3,'nick-name'])
Z([a,[[6],[[7],[3,'user']],[3,'nickName']]])
Z([3,'half-line'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_1);return __WXML_GLOBAL__.ops_cached.$gwx35_1
}
function gz$gwx35_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_2)return __WXML_GLOBAL__.ops_cached.$gwx35_2
__WXML_GLOBAL__.ops_cached.$gwx35_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'stardynamics'])
Z([[7],[3,'starDynamics']])
Z([3,'star-container'])
Z([a,[3,'position:fixed; left:'],[[2,'-'],[[7],[3,'startX']],[1,20]],[3,'px; top:'],[[2,'-'],[[7],[3,'startY']],[1,20]],[3,'px']])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/f1.png'])
Z([3,'animation : imagef1 0.65s infinite 0.1s'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/f2.png'])
Z([3,'animation : imagef2 0.5s infinite 0.13s'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/f3.png'])
Z([3,'animation : imagef3 0.65s infinite 0.2s'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/f4.png'])
Z([3,'animation : imagef4 0.7s infinite 0.05s'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/f5.png'])
Z([3,'animation : imagef5 0.6s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/f6.png'])
Z([3,'animation : imagef6 0.5s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/f7.png'])
Z([3,'animation : imagef7 0.7s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/b1.png'])
Z([3,'animation : imageb1 0.3s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/b2.png'])
Z([3,'animation : imageb2 0.5s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/b3.png'])
Z([3,'animation : imagb3 0.7s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/b4.png'])
Z([3,'animation : imageb4 0.6s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/b5.png'])
Z([3,'animation : imageb5 0.6s infinite 0.2s'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/b6.png'])
Z([3,'animation : imageb6 0.4s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/red1.png'])
Z([3,'animation : imagered1 0.9s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/red2.png'])
Z([3,'animation : imagered2 0.9s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/red3.png'])
Z([3,'animation : imagered3 0.8s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/red4.png'])
Z([3,'animation : imagered4 0.6s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/red5.png'])
Z([3,'animation : imagered5 0.9s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/red6.png'])
Z([3,'animation : imagered6 1s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/g1.png'])
Z([3,'animation : imageg1 0.7s infinite 0.1s'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/g2.png'])
Z([3,'animation : imageg2 0.7s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/g3.png'])
Z([3,'animation : imageg3 0.5s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/g4.png'])
Z([3,'animation : imageg4 0.7s infinite 0.2s'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/g5.png'])
Z([3,'animation : imageg5 0.4s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/g6.png'])
Z([3,'animation : imageg6 0.9s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/o1.png'])
Z([3,'animation : imageo1 0.6s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/o2.png'])
Z([3,'animation : imageo2 0.8s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/o3.png'])
Z([3,'animation : imageo3 0.7s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/o4.png'])
Z([3,'animation : imageo4 0.65s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/o5.png'])
Z([3,'animation : imageo5 0.9s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/o6.png'])
Z([3,'animation : imageo6 0.6s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/y1.png'])
Z([3,'animation : imagey1 0.6s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/y2.png'])
Z([3,'animation : imagey2 0.8s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/y3.png'])
Z([3,'animation : imagey3 0.7s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/y4.png'])
Z([3,'animation : imagey4 0.65s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/y5.png'])
Z([3,'animation : imagey5 0.9s infinite'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/y6.png'])
Z([3,'animation : imagey6 0.6s infinite'])
Z([[2,'<'],[[7],[3,'num']],[1,10]])
Z([3,'star-icon'])
Z([3,'aspectFit'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/star1.png'])
Z([3,'left: 10rpx'])
Z([[2,'<'],[[7],[3,'num']],[1,50]])
Z(z[79])
Z(z[80])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/star2.png'])
Z([3,'left: 30rpx'])
Z([[2,'<'],[[7],[3,'num']],[1,200]])
Z(z[79])
Z(z[80])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/star3.png'])
Z([3,'left: 60rpx'])
Z(z[79])
Z(z[80])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/star/star4.png'])
Z(z[92])
Z([3,'star-num star-font'])
Z([a,[[7],[3,'num']]])
Z([[7],[3,'simpleStar']])
Z([3,'simple'])
Z([a,z[3][1],z[3][2],z[3][3],z[3][4],z[3][5]])
Z([[2,'+'],[[2,'+'],[1,'https://s0.pipi.cn/wxapp/images/pgc/star/'],[[6],[[7],[3,'ranNum']],[1,0]]],[1,'.png']])
Z([3,'animation : imageg5 0.55s'])
Z([[2,'+'],[[2,'+'],[1,'https://s0.pipi.cn/wxapp/images/pgc/star/'],[[6],[[7],[3,'ranNum']],[1,1]]],[1,'.png']])
Z([3,'animation : imagered1 0.55s'])
Z([[2,'+'],[[2,'+'],[1,'https://s0.pipi.cn/wxapp/images/pgc/star/'],[[6],[[7],[3,'ranNum']],[1,2]]],[1,'.png']])
Z([3,'animation : imagered5 0.55s'])
Z([[2,'+'],[[2,'+'],[1,'https://s0.pipi.cn/wxapp/images/pgc/star/'],[[6],[[7],[3,'ranNum']],[1,3]]],[1,'.png']])
Z([3,'animation : imageo4 0.55s'])
Z([[2,'+'],[[2,'+'],[1,'https://s0.pipi.cn/wxapp/images/pgc/star/'],[[6],[[7],[3,'ranNum']],[1,4]]],[1,'.png']])
Z([3,'animation : imagey5 0.55s'])
Z([[2,'+'],[[2,'+'],[1,'https://s0.pipi.cn/wxapp/images/pgc/star/'],[[6],[[7],[3,'ranNum']],[1,5]]],[1,'.png']])
Z([3,'animation : imagey6 0.55s'])
Z([[2,'+'],[[2,'+'],[1,'https://s0.pipi.cn/wxapp/images/pgc/star/'],[[6],[[7],[3,'ranNum']],[1,6]]],[1,'.png']])
Z([3,'animation : imageo1 0.55s'])
Z([[2,'+'],[[2,'+'],[1,'https://s0.pipi.cn/wxapp/images/pgc/star/'],[[6],[[7],[3,'ranNum']],[1,7]]],[1,'.png']])
Z([3,'animation : imageo2 0.55s'])
Z([[2,'+'],[[2,'+'],[1,'https://s0.pipi.cn/wxapp/images/pgc/star/'],[[6],[[7],[3,'ranNum']],[1,8]]],[1,'.png']])
Z([3,'animation : imageo3 0.55s'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_2);return __WXML_GLOBAL__.ops_cached.$gwx35_2
}
__WXML_GLOBAL__.ops_set.$gwx35=z;
__WXML_GLOBAL__.ops_init.$gwx35=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/pgc/_news.wxml','./pages/pgc/_stardynamics.wxml'];d_[x[0]]={}
d_[x[0]]["news"]=function(e,s,r,gg){
var z=gz$gwx35_1()
var b=x[0]+':news'
r.wxVkey=b
gg.f=$gdc(f_["./pages/pgc/_news.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',1,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',7,e,s,gg)
var oD=_mz(z,'image',['class',8,'mode',1,'src',2],[],e,s,gg)
var fE=_mz(z,'image',['class',11,'mode',1,'src',2],[],e,s,gg)
_(oD,fE)
var cF=_n('view')
_rz(z,cF,'class',14,e,s,gg)
_(oD,cF)
_(xC,oD)
var hG=_n('view')
_rz(z,hG,'class',15,e,s,gg)
var oH=_mz(z,'image',['class',16,'mode',1,'src',2],[],e,s,gg)
_(hG,oH)
var cI=_n('text')
_rz(z,cI,'class',19,e,s,gg)
var oJ=_oz(z,20,e,s,gg)
_(cI,oJ)
_(hG,cI)
_(xC,hG)
_(oB,xC)
var lK=_n('view')
_rz(z,lK,'class',21,e,s,gg)
var tM=_n('view')
_rz(z,tM,'class',22,e,s,gg)
var eN=_oz(z,23,e,s,gg)
_(tM,eN)
_(lK,tM)
var aL=_v()
_(lK,aL)
if(_oz(z,24,e,s,gg)){aL.wxVkey=1
var bO=_n('view')
_rz(z,bO,'class',25,e,s,gg)
var oP=_mz(z,'image',['class',26,'src',1],[],e,s,gg)
_(bO,oP)
var xQ=_n('text')
_rz(z,xQ,'class',28,e,s,gg)
var oR=_oz(z,29,e,s,gg)
_(xQ,oR)
_(bO,xQ)
_(aL,bO)
}
aL.wxXCkey=1
_(oB,lK)
_(r,oB)
var fS=_n('view')
_rz(z,fS,'class',30,e,s,gg)
_(r,fS)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx35_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["stardynamics"]=function(e,s,r,gg){
var z=gz$gwx35_2()
var b=x[1]+':stardynamics'
r.wxVkey=b
gg.f=$gdc(f_["./pages/pgc/_stardynamics.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var oD=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var cF=_mz(z,'image',['src',4,'style',1],[],e,s,gg)
_(oD,cF)
var hG=_mz(z,'image',['src',6,'style',1],[],e,s,gg)
_(oD,hG)
var oH=_mz(z,'image',['src',8,'style',1],[],e,s,gg)
_(oD,oH)
var cI=_mz(z,'image',['src',10,'style',1],[],e,s,gg)
_(oD,cI)
var oJ=_mz(z,'image',['src',12,'style',1],[],e,s,gg)
_(oD,oJ)
var lK=_mz(z,'image',['src',14,'style',1],[],e,s,gg)
_(oD,lK)
var aL=_mz(z,'image',['src',16,'style',1],[],e,s,gg)
_(oD,aL)
var tM=_mz(z,'image',['src',18,'style',1],[],e,s,gg)
_(oD,tM)
var eN=_mz(z,'image',['src',20,'style',1],[],e,s,gg)
_(oD,eN)
var bO=_mz(z,'image',['src',22,'style',1],[],e,s,gg)
_(oD,bO)
var oP=_mz(z,'image',['src',24,'style',1],[],e,s,gg)
_(oD,oP)
var xQ=_mz(z,'image',['src',26,'style',1],[],e,s,gg)
_(oD,xQ)
var oR=_mz(z,'image',['src',28,'style',1],[],e,s,gg)
_(oD,oR)
var fS=_mz(z,'image',['src',30,'style',1],[],e,s,gg)
_(oD,fS)
var cT=_mz(z,'image',['src',32,'style',1],[],e,s,gg)
_(oD,cT)
var hU=_mz(z,'image',['src',34,'style',1],[],e,s,gg)
_(oD,hU)
var oV=_mz(z,'image',['src',36,'style',1],[],e,s,gg)
_(oD,oV)
var cW=_mz(z,'image',['src',38,'style',1],[],e,s,gg)
_(oD,cW)
var oX=_mz(z,'image',['src',40,'style',1],[],e,s,gg)
_(oD,oX)
var lY=_mz(z,'image',['src',42,'style',1],[],e,s,gg)
_(oD,lY)
var aZ=_mz(z,'image',['src',44,'style',1],[],e,s,gg)
_(oD,aZ)
var t1=_mz(z,'image',['src',46,'style',1],[],e,s,gg)
_(oD,t1)
var e2=_mz(z,'image',['src',48,'style',1],[],e,s,gg)
_(oD,e2)
var b3=_mz(z,'image',['src',50,'style',1],[],e,s,gg)
_(oD,b3)
var o4=_mz(z,'image',['src',52,'style',1],[],e,s,gg)
_(oD,o4)
var x5=_mz(z,'image',['src',54,'style',1],[],e,s,gg)
_(oD,x5)
var o6=_mz(z,'image',['src',56,'style',1],[],e,s,gg)
_(oD,o6)
var f7=_mz(z,'image',['src',58,'style',1],[],e,s,gg)
_(oD,f7)
var c8=_mz(z,'image',['src',60,'style',1],[],e,s,gg)
_(oD,c8)
var h9=_mz(z,'image',['src',62,'style',1],[],e,s,gg)
_(oD,h9)
var o0=_mz(z,'image',['src',64,'style',1],[],e,s,gg)
_(oD,o0)
var cAB=_mz(z,'image',['src',66,'style',1],[],e,s,gg)
_(oD,cAB)
var oBB=_mz(z,'image',['src',68,'style',1],[],e,s,gg)
_(oD,oBB)
var lCB=_mz(z,'image',['src',70,'style',1],[],e,s,gg)
_(oD,lCB)
var aDB=_mz(z,'image',['src',72,'style',1],[],e,s,gg)
_(oD,aDB)
var tEB=_mz(z,'image',['src',74,'style',1],[],e,s,gg)
_(oD,tEB)
var eFB=_mz(z,'image',['src',76,'style',1],[],e,s,gg)
_(oD,eFB)
var fE=_v()
_(oD,fE)
if(_oz(z,78,e,s,gg)){fE.wxVkey=1
var bGB=_mz(z,'image',['class',79,'mode',1,'src',2,'style',3],[],e,s,gg)
_(fE,bGB)
}
else if(_oz(z,83,e,s,gg)){fE.wxVkey=2
var oHB=_mz(z,'image',['class',84,'mode',1,'src',2,'style',3],[],e,s,gg)
_(fE,oHB)
}
else if(_oz(z,88,e,s,gg)){fE.wxVkey=3
var xIB=_mz(z,'image',['class',89,'mode',1,'src',2,'style',3],[],e,s,gg)
_(fE,xIB)
}
else{fE.wxVkey=4
var oJB=_mz(z,'image',['class',93,'mode',1,'src',2,'style',3],[],e,s,gg)
_(fE,oJB)
}
var fKB=_n('view')
_rz(z,fKB,'class',97,e,s,gg)
var cLB=_oz(z,98,e,s,gg)
_(fKB,cLB)
_(oD,fKB)
fE.wxXCkey=1
_(oB,oD)
}
var xC=_v()
_(r,xC)
if(_oz(z,99,e,s,gg)){xC.wxVkey=1
var hMB=_mz(z,'view',['class',100,'style',1],[],e,s,gg)
var oNB=_mz(z,'image',['src',102,'style',1],[],e,s,gg)
_(hMB,oNB)
var cOB=_mz(z,'image',['src',104,'style',1],[],e,s,gg)
_(hMB,cOB)
var oPB=_mz(z,'image',['src',106,'style',1],[],e,s,gg)
_(hMB,oPB)
var lQB=_mz(z,'image',['src',108,'style',1],[],e,s,gg)
_(hMB,lQB)
var aRB=_mz(z,'image',['src',110,'style',1],[],e,s,gg)
_(hMB,aRB)
var tSB=_mz(z,'image',['src',112,'style',1],[],e,s,gg)
_(hMB,tSB)
var eTB=_mz(z,'image',['src',114,'style',1],[],e,s,gg)
_(hMB,eTB)
var bUB=_mz(z,'image',['src',116,'style',1],[],e,s,gg)
_(hMB,bUB)
var oVB=_mz(z,'image',['src',118,'style',1],[],e,s,gg)
_(hMB,oVB)
_(xC,hMB)
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx35_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pgc/_news.wxml'] = [$gwx35, './pages/pgc/_news.wxml'];else __wxAppCode__['pages/pgc/_news.wxml'] = $gwx35( './pages/pgc/_news.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pgc/_stardynamics.wxml'] = [$gwx35, './pages/pgc/_stardynamics.wxml'];else __wxAppCode__['pages/pgc/_stardynamics.wxml'] = $gwx35( './pages/pgc/_stardynamics.wxml' );
	;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/pgc/_news.wxss'))__COMMON_STYLESHEETS__['./pages/pgc/_news.wxss']=[".",[1],"container{display:-webkit-flex;display:flex;padding:",[0,24]," ",[0,30],"}\n.",[1],"container .",[1],"text{-webkit-line-clamp:3;-webkit-box-orient:vertical;display:-webkit-box;height:",[0,132],";line-height:",[0,44],";overflow:hidden;width:100%}\n.",[1],"container .",[1],"text-font{color:#333;font-family:PingFangSC-Medium;font-size:",[0,32],";letter-spacing:0}\n.",[1],"container .",[1],"two-lines{-webkit-line-clamp:2;-webkit-box-orient:vertical;display:-webkit-box;height:",[0,88],";overflow:hidden;text-overflow:ellipsis}\n.",[1],"container .",[1],"image{-webkit-flex-shrink:0;flex-shrink:0;height:",[0,156],";width:",[0,204],"}\n.",[1],"container .",[1],"image .",[1],"video-mask{height:100%;left:0;position:absolute;top:0;width:100%;z-index:-2}\n.",[1],"container .",[1],"image .",[1],"video-shade{background:rgba(0,0,0,.7);height:100%;left:0;position:absolute;top:0;width:100%;z-index:-1}\n.",[1],"container .",[1],"image .",[1],"poster{height:",[0,156],";position:relative;width:",[0,204],";z-index:0}\n.",[1],"container .",[1],"image .",[1],"image-info{height:",[0,156],";position:relative;top:",[0,-160],"}\n.",[1],"container .",[1],"image .",[1],"play-icon{bottom:0;height:",[0,48],";left:0;margin:auto;position:absolute;right:0;top:0;width:",[0,48],"}\n.",[1],"container .",[1],"image .",[1],"play-time{bottom:",[0,10],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,22],";position:absolute;right:",[0,10],"}\n.",[1],"container .",[1],"video-message{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;padding:0 0 0 ",[0,20],"}\n.",[1],"container .",[1],"flex-center{-webkit-justify-content:center;justify-content:center}\n.",[1],"container .",[1],"video-user{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-top:",[0,12],"}\n.",[1],"container .",[1],"video-user .",[1],"avatar{border-radius:50%;height:",[0,28],";width:",[0,28],"}\n.",[1],"container .",[1],"video-user .",[1],"nick-name{color:#666;font-size:",[0,26],";line-height:",[0,36],";margin-left:",[0,8],"}\n.",[1],"half-line{border-bottom:",[0,1]," solid #e8e8e8;height:0;margin:0 ",[0,30],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/pgc/_stardynamics.wxss'))__COMMON_STYLESHEETS__['./pages/pgc/_stardynamics.wxss']=[".",[1],"star-container{height:",[0,60],";padding:0;width:",[0,60],";z-index:999}\n.",[1],"star-container wx-image{height:",[0,62],";position:absolute;width:",[0,62],"}\n.",[1],"star-container .",[1],"star-icon{-webkit-animation:staricon .3s infinite;animation:staricon .3s infinite;bottom:",[0,50],";height:",[0,130],";position:absolute;width:",[0,250],";z-index:111}\n.",[1],"star-container .",[1],"star-num{bottom:",[0,5],";height:",[0,150],";left:",[0,-70],";position:absolute;text-align:right;-webkit-transform:rotate(-4deg);transform:rotate(-4deg);width:",[0,150],";z-index:222}\n.",[1],"star-container .",[1],"star-font{-webkit-text-stroke:",[0,2]," #df0d00;color:#ffd994;font-family:ArialRoundedMTBold;font-size:",[0,65],";text-shadow:0 ",[0,4]," 0 #b10400}\n@-webkit-keyframes staricon{from{height:",[0,130],"}\nto{height:",[0,150],"}\n}@keyframes staricon{from{height:",[0,130],"}\nto{height:",[0,150],"}\n}.",[1],"star-container .",[1],"simply-img{opacity:0}\n.",[1],"simple{height:",[0,60],";padding:0;width:",[0,60],";z-index:999}\n.",[1],"simple wx-image{height:",[0,62],";position:absolute;width:",[0,62],"}\n@-webkit-keyframes imagef1{from{bottom:0;left:0}\nto{bottom:",[0,400],";left:",[0,400],"}\n}@keyframes imagef1{from{bottom:0;left:0}\nto{bottom:",[0,400],";left:",[0,400],"}\n}@-webkit-keyframes imagef2{from{bottom:0;left:0}\nto{bottom:",[0,-400],";left:",[0,360],"}\n}@keyframes imagef2{from{bottom:0;left:0}\nto{bottom:",[0,-400],";left:",[0,360],"}\n}@-webkit-keyframes imagef3{from{bottom:0;left:0}\nto{bottom:",[0,-40],";left:",[0,800],"}\n}@keyframes imagef3{from{bottom:0;left:0}\nto{bottom:",[0,-40],";left:",[0,800],"}\n}@-webkit-keyframes imagef4{from{bottom:0;left:0}\nto{bottom:",[0,-320],";left:",[0,160],"}\n}@keyframes imagef4{from{bottom:0;left:0}\nto{bottom:",[0,-320],";left:",[0,160],"}\n}@-webkit-keyframes imagef5{from{bottom:0;left:0}\nto{bottom:0;left:",[0,200],"}\n}@keyframes imagef5{from{bottom:0;left:0}\nto{bottom:0;left:",[0,200],"}\n}@-webkit-keyframes imagef6{from{bottom:0;left:0}\nto{bottom:",[0,-140],";left:",[0,-160],"}\n}@keyframes imagef6{from{bottom:0;left:0}\nto{bottom:",[0,-140],";left:",[0,-160],"}\n}@-webkit-keyframes imagef7{from{bottom:0;left:0}\nto{bottom:",[0,300],";left:",[0,160],"}\n}@keyframes imagef7{from{bottom:0;left:0}\nto{bottom:",[0,300],";left:",[0,160],"}\n}@-webkit-keyframes imageb1{from{bottom:0;left:0}\nto{bottom:",[0,80],";left:",[0,200],"}\n}@keyframes imageb1{from{bottom:0;left:0}\nto{bottom:",[0,80],";left:",[0,200],"}\n}@-webkit-keyframes imageb2{from{bottom:0;left:0}\nto{bottom:",[0,-80],";left:",[0,100],"}\n}@keyframes imageb2{from{bottom:0;left:0}\nto{bottom:",[0,-80],";left:",[0,100],"}\n}@-webkit-keyframes imageb3{from{bottom:0;left:0}\nto{bottom:",[0,40],";left:",[0,-100],"}\n}@keyframes imageb3{from{bottom:0;left:0}\nto{bottom:",[0,40],";left:",[0,-100],"}\n}@-webkit-keyframes imageb4{from{bottom:0;left:0}\nto{bottom:",[0,240],";left:",[0,-100],"}\n}@keyframes imageb4{from{bottom:0;left:0}\nto{bottom:",[0,240],";left:",[0,-100],"}\n}@-webkit-keyframes imageb5{from{bottom:0;left:0}\nto{bottom:",[0,-50],";left:",[0,-50],"}\n}@keyframes imageb5{from{bottom:0;left:0}\nto{bottom:",[0,-50],";left:",[0,-50],"}\n}@-webkit-keyframes imageb6{from{bottom:0;left:0}\nto{bottom:",[0,80],";left:",[0,-20],"}\n}@keyframes imageb6{from{bottom:0;left:0}\nto{bottom:",[0,80],";left:",[0,-20],"}\n}@-webkit-keyframes imagered1{from{bottom:0;left:0}\nto{bottom:",[0,200],";left:",[0,400],"}\n}@keyframes imagered1{from{bottom:0;left:0}\nto{bottom:",[0,200],";left:",[0,400],"}\n}@-webkit-keyframes imagered2{from{bottom:0;left:0}\nto{bottom:",[0,-40],";left:",[0,360],"}\n}@keyframes imagered2{from{bottom:0;left:0}\nto{bottom:",[0,-40],";left:",[0,360],"}\n}@-webkit-keyframes imagered3{from{bottom:0;left:0}\nto{bottom:",[0,160],";left:",[0,200],"}\n}@keyframes imagered3{from{bottom:0;left:0}\nto{bottom:",[0,160],";left:",[0,200],"}\n}@-webkit-keyframes imagered4{from{bottom:0;left:0}\nto{bottom:",[0,320],";left:",[0,100],"}\n}@keyframes imagered4{from{bottom:0;left:0}\nto{bottom:",[0,320],";left:",[0,100],"}\n}@-webkit-keyframes imagered5{from{bottom:0;left:0}\nto{bottom:",[0,380],";left:",[0,200],"}\n}@keyframes imagered5{from{bottom:0;left:0}\nto{bottom:",[0,380],";left:",[0,200],"}\n}@-webkit-keyframes imagered6{from{bottom:0;left:0}\nto{bottom:",[0,100],";left:",[0,100],"}\n}@keyframes imagered6{from{bottom:0;left:0}\nto{bottom:",[0,100],";left:",[0,100],"}\n}@-webkit-keyframes imageg1{from{bottom:0;left:0}\nto{bottom:",[0,-100],";left:",[0,200],"}\n}@keyframes imageg1{from{bottom:0;left:0}\nto{bottom:",[0,-100],";left:",[0,200],"}\n}@-webkit-keyframes imageg2{from{bottom:0;left:0}\nto{bottom:",[0,-300],";left:",[0,300],"}\n}@keyframes imageg2{from{bottom:0;left:0}\nto{bottom:",[0,-300],";left:",[0,300],"}\n}@-webkit-keyframes imageg3{from{bottom:0;left:0}\nto{bottom:",[0,300],";left:",[0,300],"}\n}@keyframes imageg3{from{bottom:0;left:0}\nto{bottom:",[0,300],";left:",[0,300],"}\n}@-webkit-keyframes imageg4{from{bottom:0;left:0}\nto{bottom:",[0,60],";left:",[0,500],"}\n}@keyframes imageg4{from{bottom:0;left:0}\nto{bottom:",[0,60],";left:",[0,500],"}\n}@-webkit-keyframes imageg5{from{bottom:0;left:0}\nto{bottom:",[0,300],";left:",[0,300],"}\n}@keyframes imageg5{from{bottom:0;left:0}\nto{bottom:",[0,300],";left:",[0,300],"}\n}@-webkit-keyframes imageg6{from{bottom:0;left:0}\nto{bottom:",[0,240],";left:",[0,40],"}\n}@keyframes imageg6{from{bottom:0;left:0}\nto{bottom:",[0,240],";left:",[0,40],"}\n}@-webkit-keyframes imageo1{from{bottom:0;left:0}\nto{bottom:",[0,240],";left:",[0,40],"}\n}@keyframes imageo1{from{bottom:0;left:0}\nto{bottom:",[0,240],";left:",[0,40],"}\n}@-webkit-keyframes imageo2{from{bottom:0;left:0}\nto{bottom:",[0,80],";left:",[0,360],"}\n}@keyframes imageo2{from{bottom:0;left:0}\nto{bottom:",[0,80],";left:",[0,360],"}\n}@-webkit-keyframes imageo3{from{bottom:0;left:0}\nto{bottom:",[0,200],";left:",[0,360],"}\n}@keyframes imageo3{from{bottom:0;left:0}\nto{bottom:",[0,200],";left:",[0,360],"}\n}@-webkit-keyframes imageo4{from{bottom:0;left:0}\nto{bottom:",[0,400],";left:",[0,400],"}\n}@keyframes imageo4{from{bottom:0;left:0}\nto{bottom:",[0,400],";left:",[0,400],"}\n}@-webkit-keyframes imageo5{from{bottom:0;left:0}\nto{bottom:",[0,100],";left:",[0,-100],"}\n}@keyframes imageo5{from{bottom:0;left:0}\nto{bottom:",[0,100],";left:",[0,-100],"}\n}@-webkit-keyframes imageo6{from{bottom:0;left:0}\nto{bottom:",[0,300],";left:",[0,-20],"}\n}@keyframes imageo6{from{bottom:0;left:0}\nto{bottom:",[0,300],";left:",[0,-20],"}\n}@-webkit-keyframes imagey1{from{bottom:0;left:0}\nto{bottom:",[0,-100],";left:",[0,360],"}\n}@keyframes imagey1{from{bottom:0;left:0}\nto{bottom:",[0,-100],";left:",[0,360],"}\n}@-webkit-keyframes imagey2{from{bottom:0;left:0}\nto{bottom:",[0,200],";left:",[0,360],"}\n}@keyframes imagey2{from{bottom:0;left:0}\nto{bottom:",[0,200],";left:",[0,360],"}\n}@-webkit-keyframes imagey3{from{bottom:0;left:0}\nto{bottom:",[0,100],";left:",[0,240],"}\n}@keyframes imagey3{from{bottom:0;left:0}\nto{bottom:",[0,100],";left:",[0,240],"}\n}@-webkit-keyframes imagey4{from{bottom:0;left:0}\nto{bottom:",[0,200],";left:",[0,100],"}\n}@keyframes imagey4{from{bottom:0;left:0}\nto{bottom:",[0,200],";left:",[0,100],"}\n}@-webkit-keyframes imagey5{from{bottom:0;left:0}\nto{bottom:",[0,200],";left:",[0,300],"}\n}@keyframes imagey5{from{bottom:0;left:0}\nto{bottom:",[0,200],";left:",[0,300],"}\n}@-webkit-keyframes imagey6{from{bottom:0;left:0}\nto{bottom:",[0,400],";left:",[0,-100],"}\n}@keyframes imagey6{from{bottom:0;left:0}\nto{bottom:",[0,400],";left:",[0,-100],"}\n}",];
var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead(["[is\x3d\x22components/double-feed/index\x22]{display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;-webkit-flex-direction:column;flex-direction:column}\n[is\x3d\x22pages/show/list/component/tab/index\x22]{box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;width:100%}\n",])();setCssToHead([],undefined,{path:"./pages/pgc/app.wxss"})();;__wxAppCode__['pages/pgc/_news.wxss'] = setCssToHead([[2,"./pages/pgc/_news.wxss"]],undefined,{path:"./pages/pgc/_news.wxss"});__wxAppCode__['pages/pgc/_stardynamics.wxss'] = setCssToHead([[2,"./pages/pgc/_stardynamics.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/pgc/_stardynamics.wxss:1:851)",{path:"./pages/pgc/_stardynamics.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/pgc/');$gwx35_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_0 || [];
function gz$gwx35_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([3,'initData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z([[2,'!=='],[[6],[[7],[3,'exception']],[3,'type']],[1,0]])
Z([[6],[[7],[3,'video']],[3,'url']])
Z([3,'pageScroll'])
Z([1,false])
Z([3,'page'])
Z([1,true])
Z(z[7])
Z([3,'content'])
Z([3,'video scroll-view-stats'])
Z([a,[3,'height: '],[[6],[[7],[3,'videoInfo']],[3,'height']],[3,'rpx']])
Z([3,'endedVideo'])
Z([3,'pauseVideo'])
Z([3,'playVideo'])
Z([3,'timeUpdate'])
Z([3,'view-video-tag'])
Z([3,'pgcVideo'])
Z([[7],[3,'currentTime']])
Z([3,'contain'])
Z(z[5])
Z([a,z[13][1],z[13][2],z[13][3]])
Z([[7],[3,'videoEnd']])
Z([3,'end-tips'])
Z([a,z[13][1],z[13][2],z[13][3]])
Z([3,'videoReplay'])
Z([3,'video-end-replay'])
Z([3,'replay-icon'])
Z([3,'aspectFill'])
Z([3,'https://p0.meituan.net/scarlett/e1ae7f790d4a130de1cd90b5be6ddfdc1597.png'])
Z([3,'text'])
Z([3,'重播'])
Z([3,'video-end-share'])
Z([3,'share'])
Z([3,'true'])
Z([3,'share-icon'])
Z(z[30])
Z([3,'https://p0.meituan.net/scarlett/ba68e9d6fb94bcfe89e4ea637d9732841624.png'])
Z(z[32])
Z([3,'分享好友'])
Z([[7],[3,'isWifi']])
Z([3,'is-not-wifi'])
Z([3,'当前为非Wi-Fi环境，请注意流量消耗'])
Z([3,'video-content'])
Z([a,[3,'padding-top: '],[[6],[[7],[3,'videoInfo']],[3,'fixedHeight']],z[13][3]])
Z([a,[3,'video-info '],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'userModel']],[3,'avatarUrl']],[[6],[[7],[3,'userModel']],[3,'nickName']]],[1,''],[1,'no-user']]])
Z([3,'video-name'])
Z([a,[[6],[[7],[3,'video']],[3,'tl']]])
Z([[2,'&&'],[[7],[3,'userModel']],[[6],[[7],[3,'userModel']],[3,'nickName']]])
Z([3,'up-info'])
Z([3,'avatar'])
Z([[6],[[7],[3,'userModel']],[3,'avatarUrl']])
Z([3,'up-info-text'])
Z([3,'up-text'])
Z([3,'up-name'])
Z([a,[[6],[[7],[3,'userModel']],[3,'nickName']]])
Z([[2,'==='],[[6],[[7],[3,'userModel']],[3,'vipType']],[1,4]])
Z([3,'up-icon'])
Z([3,'https://p1.meituan.net/scarlett/c02155b0f4f06f623225dab9cd6fda9d346.png'])
Z([3,'play-info'])
Z([3,'up-item'])
Z([a,[[6],[[7],[3,'video']],[3,'created']]])
Z([3,'no-up-info play-info'])
Z(z[62])
Z([a,z[63][1]])
Z([3,'play-num'])
Z([a,[[6],[[7],[3,'video']],[3,'count']],[3,'次播放']])
Z([[6],[[7],[3,'movie']],[3,'id']])
Z([3,'video-movie'])
Z([3,'external-card-movie'])
Z(z[69])
Z([3,'middle-operation-bar'])
Z([a,[3,'margin-top:'],[[2,'?:'],[[6],[[7],[3,'movie']],[3,'id']],[1,'0'],[1,'-35rpx']]])
Z([3,'middle-one'])
Z([3,'longTabStar'])
Z([3,'starVideo'])
Z([3,'touchEnd'])
Z([3,'operation-bar-button middle-star scroll-view-stats'])
Z([[2,'?:'],[[2,'!'],[[6],[[7],[3,'video']],[3,'isApprove']]],[1,'b_movie_cncrrvei_mc'],[1,'b_movie_ga9nzobq_mc']])
Z([a,[3,'{ custom: {support:1, position:\x27center\x27, video_id: '],[[7],[3,'videoId']],[3,', movieId: '],z[69],[3,' } }']])
Z([3,'b_movie_cncrrvei_mv'])
Z([[2,'!'],[[6],[[7],[3,'video']],[3,'isApprove']]])
Z([3,'middle-star-img middle-star-icon'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/middle-star-n.png'])
Z(z[84])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/middle-star-y.png'])
Z([3,'middle-star-num'])
Z([a,[[2,'||'],[[6],[[7],[3,'video']],[3,'approveShow']],[1,'赞']]])
Z([3,'middle-two'])
Z([3,'doNoting'])
Z([3,'operation-bar-button middle-shareto-wechat scroll-view-stats'])
Z([3,'b_movie_o3gj0704_mc'])
Z([a,[3,'{custom:{share:\x27video\x27,type:\x27friends\x27,support:1,position:\x27center\x27,video_id: '],z[81][2],z[81][3],z[69],z[81][5]])
Z([3,'b_movie_o3gj0704_mv'])
Z(z[35])
Z([3,'shareto-wechat-img'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/middle-share.png'])
Z(z[41])
Z([3,'pgc-list'])
Z([3,'pgcitem'])
Z([[7],[3,'pgcList']])
Z([3,'key'])
Z([[9],[[10],[[7],[3,'pgcitem']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'news'])
Z([[2,'&&'],[[2,'>'],[[7],[3,'totalPgcNum']],[1,5]],[[2,'==='],[[6],[[7],[3,'pgcList']],[3,'length']],[1,5]]])
Z([3,'toLoadMore'])
Z([3,'loadmore scroll-view-stats'])
Z([3,'b_movie_r35r1uqu_mc'])
Z([a,[3,'{ video_id: '],z[81][2],z[81][3],z[69],[3,' }']])
Z([3,'b_movie_r35r1uqu_mv'])
Z([3,'查看更多'])
Z([[2,'!'],[[7],[3,'totalPgcNum']]])
Z([3,'tip'])
Z([3,'tip-line1'])
Z([3,'tip-text'])
Z([3,'到底了喵'])
Z([3,'tip-line2'])
Z([3,'operation-bar'])
Z(z[76])
Z(z[77])
Z(z[78])
Z([3,'start'])
Z(z[80])
Z([a,[3,'{movie_id: \x27456\x27, custom: {support:2, position:\x27center\x27, video_id: \x27'],z[81][2],[3,'\x27 } }']])
Z(z[83])
Z([3,'star-icon'])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/bottom-star-n.png'])
Z(z[127])
Z(z[87])
Z([3,'star-num'])
Z([a,[[2,'||'],[[6],[[7],[3,'video']],[3,'approveShow']],[1,'赞']]])
Z(z[91])
Z([3,'operation-bar-button shareto-wechat'])
Z(z[93])
Z([3,'{custom:{share:\x27video\x27,type:\x27friends\x27,support:2}}'])
Z(z[35])
Z(z[97])
Z([3,'https://s0.pipi.cn/wxapp/images/pgc/bottom-share.png'])
Z([3,'shareto-wechat-text'])
Z(z[41])
Z([3,'star-dynamics'])
Z([[9],[[9],[[9],[[10],[[7],[3,'starDynamicsData']]],[[8],'starDynamics',[[7],[3,'starDynamics']]]],[[8],'ranNum',[[7],[3,'ranNum']]]],[[8],'simpleStar',[[7],[3,'simpleStar']]]])
Z([3,'stardynamics'])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_0=true;
var x=['./pages/pgc/index.wxml','_news.wxml','_stardynamics.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var oD=e_[x[0]].i
var fE=e_[x[0]].j
_ai(oD,x[1],e_,x[0],1,1)
_ai(oD,x[2],e_,x[0],1,27)
var oH=_n('loading')
_rz(z,oH,'visible',0,e,s,gg)
_(r,oH)
var cI=_mz(z,'exception',['bindrefresh',1,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(r,cI)
var cF=_v()
_(r,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
var oJ=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',6,'bounces',1,'class',2,'enhanced',3,'throttle',4],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',11,e,s,gg)
var aL=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
var tM=_mz(z,'video',['autoplay',-1,'controls',-1,'enablePlayGesture',-1,'vslideGesture',-1,'vslideGestureInFullscreen',-1,'bindended',14,'bindpause',1,'bindplay',2,'bindtimeupdate',3,'class',4,'id',5,'initialTime',6,'objectFit',7,'src',8,'style',9],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,24,e,s,gg)){eN.wxVkey=1
var bO=_mz(z,'cover-view',['class',25,'style',1],[],e,s,gg)
var oP=_mz(z,'cover-view',['bindtap',27,'class',1],[],e,s,gg)
var xQ=_mz(z,'cover-image',['class',29,'mode',1,'src',2],[],e,s,gg)
_(oP,xQ)
var oR=_n('button')
_rz(z,oR,'class',32,e,s,gg)
var fS=_oz(z,33,e,s,gg)
_(oR,fS)
_(oP,oR)
_(bO,oP)
var cT=_mz(z,'button',['class',34,'openType',1,'plain',2],[],e,s,gg)
var hU=_mz(z,'cover-image',['class',37,'mode',1,'src',2],[],e,s,gg)
_(cT,hU)
var oV=_n('button')
_rz(z,oV,'class',40,e,s,gg)
var cW=_oz(z,41,e,s,gg)
_(oV,cW)
_(cT,oV)
_(bO,cT)
_(eN,bO)
}
else if(_oz(z,42,e,s,gg)){eN.wxVkey=2
var oX=_n('cover-view')
_rz(z,oX,'class',43,e,s,gg)
var lY=_n('cover-view')
var aZ=_oz(z,44,e,s,gg)
_(lY,aZ)
_(oX,lY)
_(eN,oX)
}
eN.wxXCkey=1
_(aL,tM)
_(lK,aL)
var t1=_mz(z,'view',['class',45,'style',1],[],e,s,gg)
var o4=_n('view')
_rz(z,o4,'class',47,e,s,gg)
var o6=_n('view')
_rz(z,o6,'class',48,e,s,gg)
var f7=_oz(z,49,e,s,gg)
_(o6,f7)
_(o4,o6)
var x5=_v()
_(o4,x5)
if(_oz(z,50,e,s,gg)){x5.wxVkey=1
var c8=_n('view')
_rz(z,c8,'class',51,e,s,gg)
var h9=_mz(z,'image',['class',52,'src',1],[],e,s,gg)
_(c8,h9)
var o0=_n('view')
_rz(z,o0,'class',54,e,s,gg)
var cAB=_n('view')
_rz(z,cAB,'class',55,e,s,gg)
var lCB=_n('text')
_rz(z,lCB,'class',56,e,s,gg)
var aDB=_oz(z,57,e,s,gg)
_(lCB,aDB)
_(cAB,lCB)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,58,e,s,gg)){oBB.wxVkey=1
var tEB=_mz(z,'image',['class',59,'src',1],[],e,s,gg)
_(oBB,tEB)
}
oBB.wxXCkey=1
_(o0,cAB)
var eFB=_n('view')
_rz(z,eFB,'class',61,e,s,gg)
var bGB=_n('text')
_rz(z,bGB,'class',62,e,s,gg)
var oHB=_oz(z,63,e,s,gg)
_(bGB,oHB)
_(eFB,bGB)
_(o0,eFB)
_(c8,o0)
_(x5,c8)
}
else{x5.wxVkey=2
var xIB=_n('view')
_rz(z,xIB,'class',64,e,s,gg)
var oJB=_n('text')
_rz(z,oJB,'class',65,e,s,gg)
var fKB=_oz(z,66,e,s,gg)
_(oJB,fKB)
_(xIB,oJB)
var cLB=_n('text')
_rz(z,cLB,'class',67,e,s,gg)
var hMB=_oz(z,68,e,s,gg)
_(cLB,hMB)
_(xIB,cLB)
_(x5,xIB)
}
x5.wxXCkey=1
_(t1,o4)
var e2=_v()
_(t1,e2)
if(_oz(z,69,e,s,gg)){e2.wxVkey=1
var oNB=_n('view')
_rz(z,oNB,'class',70,e,s,gg)
var cOB=_mz(z,'movie-card',['isLogin',-1,'externalCardMovie',71,'movieId',1],[],e,s,gg)
_(oNB,cOB)
_(e2,oNB)
}
var oPB=_mz(z,'view',['class',73,'style',1],[],e,s,gg)
var lQB=_n('view')
_rz(z,lQB,'class',75,e,s,gg)
var aRB=_mz(z,'button',['bindlongtap',76,'bindtap',1,'bindtouchend',2,'class',3,'data-val_bid',4,'data-val_lab',5,'data-view_bid',6],[],e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,83,e,s,gg)){tSB.wxVkey=1
var eTB=_mz(z,'image',['class',84,'src',1],[],e,s,gg)
_(tSB,eTB)
}
else{tSB.wxVkey=2
var bUB=_mz(z,'image',['class',86,'src',1],[],e,s,gg)
_(tSB,bUB)
}
var oVB=_n('text')
_rz(z,oVB,'class',88,e,s,gg)
var xWB=_oz(z,89,e,s,gg)
_(oVB,xWB)
_(aRB,oVB)
tSB.wxXCkey=1
_(lQB,aRB)
_(oPB,lQB)
var oXB=_n('view')
_rz(z,oXB,'class',90,e,s,gg)
var fYB=_mz(z,'button',['bindtap',91,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4,'openType',5],[],e,s,gg)
var cZB=_mz(z,'image',['class',97,'src',1],[],e,s,gg)
_(fYB,cZB)
var h1B=_n('text')
var o2B=_oz(z,99,e,s,gg)
_(h1B,o2B)
_(fYB,h1B)
_(oXB,fYB)
_(oPB,oXB)
_(t1,oPB)
var c3B=_n('view')
_rz(z,c3B,'class',100,e,s,gg)
var l5B=_v()
_(c3B,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_n('view')
var oBC=_v()
_(xAC,oBC)
var fCC=_oz(z,105,e8B,t7B,gg)
var cDC=_gd(x[0],fCC,e_,d_)
if(cDC){
var hEC=_1z(z,104,e8B,t7B,gg) || {}
var cur_globalf=gg.f
oBC.wxXCkey=3
cDC(hEC,hEC,oBC,gg)
gg.f=cur_globalf
}
else _w(fCC,x[0],1,3950)
_(b9B,xAC)
return b9B
}
l5B.wxXCkey=2
_2z(z,102,a6B,e,s,gg,l5B,'pgcitem','index','key')
var o4B=_v()
_(c3B,o4B)
if(_oz(z,106,e,s,gg)){o4B.wxVkey=1
var oFC=_mz(z,'view',['bindtap',107,'class',1,'data-val_bid',2,'data-val_lab',3,'data-view_bid',4],[],e,s,gg)
var cGC=_oz(z,112,e,s,gg)
_(oFC,cGC)
_(o4B,oFC)
}
o4B.wxXCkey=1
_(t1,c3B)
var b3=_v()
_(t1,b3)
if(_oz(z,113,e,s,gg)){b3.wxVkey=1
var oHC=_n('view')
_rz(z,oHC,'class',114,e,s,gg)
var lIC=_n('view')
_rz(z,lIC,'class',115,e,s,gg)
_(oHC,lIC)
var aJC=_n('view')
_rz(z,aJC,'class',116,e,s,gg)
var tKC=_oz(z,117,e,s,gg)
_(aJC,tKC)
_(oHC,aJC)
var eLC=_n('view')
_rz(z,eLC,'class',118,e,s,gg)
_(oHC,eLC)
_(b3,oHC)
}
e2.wxXCkey=1
e2.wxXCkey=3
b3.wxXCkey=1
_(lK,t1)
_(oJ,lK)
var bMC=_n('view')
_rz(z,bMC,'class',119,e,s,gg)
var oNC=_mz(z,'view',['bindlongtap',120,'bindtap',1,'bindtouchend',2,'class',3,'data-val_bid',4,'data-val_lab',5],[],e,s,gg)
var xOC=_v()
_(oNC,xOC)
if(_oz(z,126,e,s,gg)){xOC.wxVkey=1
var oPC=_mz(z,'image',['class',127,'src',1],[],e,s,gg)
_(xOC,oPC)
}
else{xOC.wxVkey=2
var fQC=_mz(z,'image',['class',129,'src',1],[],e,s,gg)
_(xOC,fQC)
}
var cRC=_n('view')
_rz(z,cRC,'class',131,e,s,gg)
var hSC=_oz(z,132,e,s,gg)
_(cRC,hSC)
_(oNC,cRC)
xOC.wxXCkey=1
_(bMC,oNC)
var oTC=_mz(z,'button',['bindtap',133,'class',1,'data-val_bid',2,'data-val_lab',3,'openType',4],[],e,s,gg)
var cUC=_mz(z,'image',['class',138,'src',1],[],e,s,gg)
_(oTC,cUC)
var oVC=_n('text')
_rz(z,oVC,'class',140,e,s,gg)
var lWC=_oz(z,141,e,s,gg)
_(oVC,lWC)
_(oTC,oVC)
_(bMC,oTC)
_(oJ,bMC)
var aXC=_n('view')
_rz(z,aXC,'class',142,e,s,gg)
var tYC=_v()
_(aXC,tYC)
var eZC=_oz(z,144,e,s,gg)
var b1C=_gd(x[0],eZC,e_,d_)
if(b1C){
var o2C=_1z(z,143,e,s,gg) || {}
var cur_globalf=gg.f
tYC.wxXCkey=3
b1C(o2C,o2C,tYC,gg)
gg.f=cur_globalf
}
else _w(eZC,x[0],1,5417)
_(oJ,aXC)
_(cF,oJ)
}
var hG=_v()
_(r,hG)
if(_oz(z,145,e,s,gg)){hG.wxVkey=1
var x3C=_mz(z,'yoda-slider',['bind:sliderEvent',146,'id',1,'title',2],[],e,s,gg)
_(hG,x3C)
}
_ic(x[3],e_,x[0],e,s,r,gg);
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
oD.pop()
oD.pop()
fE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pgc/index.wxml'] = [$gwx35_XC_0, './pages/pgc/index.wxml'];else __wxAppCode__['pages/pgc/index.wxml'] = $gwx35_XC_0( './pages/pgc/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/pgc/index.wxss'] = setCssToHead([[2,"./pages/pgc/_news.wxss"],[2,"./pages/pgc/_stardynamics.wxss"],".",[1],"page{height:100vh}\n.",[1],"page .",[1],"content{padding-bottom:calc(",[0,120]," + env(safe-area-inset-bottom))}\n.",[1],"page .",[1],"video{background:#000;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;top:",[0,-1],";width:100%;z-index:888}\n.",[1],"page .",[1],"video .",[1],"view-video-tag{height:",[0,450],";width:100%}\n.",[1],"page .",[1],"video .",[1],"end-tips{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.35);display:-webkit-flex;display:flex;height:100%;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;top:0;width:100%}\n.",[1],"page .",[1],"video .",[1],"end-tips .",[1],"video-end-replay,.",[1],"page .",[1],"video .",[1],"end-tips .",[1],"video-end-share{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;width:",[0,96],"}\n.",[1],"page .",[1],"video .",[1],"end-tips .",[1],"video-end-replay .",[1],"replay-icon,.",[1],"page .",[1],"video .",[1],"end-tips .",[1],"video-end-replay .",[1],"share-icon,.",[1],"page .",[1],"video .",[1],"end-tips .",[1],"video-end-share .",[1],"replay-icon,.",[1],"page .",[1],"video .",[1],"end-tips .",[1],"video-end-share .",[1],"share-icon{height:",[0,76],";width:",[0,76],"}\n.",[1],"page .",[1],"video .",[1],"end-tips .",[1],"video-end-replay .",[1],"share-icon,.",[1],"page .",[1],"video .",[1],"end-tips .",[1],"video-end-share .",[1],"share-icon{left:",[0,10],";position:relative}\n.",[1],"page .",[1],"video .",[1],"end-tips .",[1],"video-end-replay .",[1],"text,.",[1],"page .",[1],"video .",[1],"end-tips .",[1],"video-end-share .",[1],"text{background:0 0!important;border-radius:0;color:#fff;font-family:PingFangSC-Regular;font-size:",[0,24],";letter-spacing:0;margin-top:",[0,12],"}\n.",[1],"page .",[1],"video .",[1],"end-tips .",[1],"video-end-replay{margin-right:",[0,66],"}\n.",[1],"page .",[1],"video .",[1],"end-tips .",[1],"video-end-share{background:0 0!important;border:none;margin:0;padding:0}\n.",[1],"page .",[1],"video .",[1],"is-not-wifi{-webkit-align-items:center;align-items:center;background:rgba(0,0,0,.35);color:#fff;display:-webkit-flex;display:flex;height:",[0,450],";-webkit-justify-content:center;justify-content:center;left:0;position:fixed;top:0;width:100%}\n.",[1],"page .",[1],"video-info{background:#fff;padding:0 ",[0,30],"}\n.",[1],"page .",[1],"video-info .",[1],"video-name{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#333;display:-webkit-box;font-family:PingFangSC-Medium;font-size:",[0,34],";line-height:",[0,48],";margin-bottom:",[0,30],";overflow:hidden;padding-top:",[0,30],"}\n.",[1],"page .",[1],"video-info .",[1],"up-info{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,77],";padding-bottom:",[0,30],"}\n.",[1],"page .",[1],"video-info .",[1],"up-info .",[1],"avatar{border-radius:50%;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,68],";width:",[0,68],"}\n.",[1],"page .",[1],"video-info .",[1],"up-info .",[1],"up-info-text{-webkit-flex:1;flex:1;height:",[0,77],";margin-left:",[0,24],";overflow:hidden}\n.",[1],"page .",[1],"video-info .",[1],"up-info .",[1],"up-text{-webkit-align-items:center;align-items:center;color:#333;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,37],";letter-spacing:0;margin-bottom:",[0,3],"}\n.",[1],"page .",[1],"video-info .",[1],"up-info .",[1],"up-text .",[1],"up-name{height:",[0,37],";line-height:",[0,37],";max-width:90%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"page .",[1],"video-info .",[1],"up-info .",[1],"up-text .",[1],"up-icon{display:inline-block;height:",[0,26],";margin-left:",[0,7],";width:",[0,26],"}\n.",[1],"page .",[1],"video-info .",[1],"play-info{color:#999;font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,37],";letter-spacing:0;line-height:",[0,37],"}\n.",[1],"page .",[1],"video-info .",[1],"play-info .",[1],"play-num{display:inline-block;margin-left:",[0,10],"}\n.",[1],"page .",[1],"no-user{height:",[0,224],"}\n.",[1],"page .",[1],"video-movie{background:#fff;width:100%}\n.",[1],"page .",[1],"video-movie .",[1],"external-card-movie{border:",[0,1]," solid #e6e6e6;border-radius:",[0,8],";margin:0 ",[0,30],";padding:",[0,10],"}\n.",[1],"page .",[1],"middle-operation-bar{-webkit-align-items:center;align-items:center;background:#fff;display:-webkit-flex;display:flex;height:",[0,172],";-webkit-justify-content:center;justify-content:center}\n.",[1],"page .",[1],"middle-operation-bar .",[1],"middle-one,.",[1],"page .",[1],"middle-operation-bar .",[1],"middle-two{border:",[0,1]," solid #d8d8d8;border-radius:",[0,38],"}\n.",[1],"page .",[1],"middle-operation-bar .",[1],"middle-one{margin-right:",[0,50],"}\n.",[1],"page .",[1],"middle-operation-bar .",[1],"middle-shareto-wechat,.",[1],"page .",[1],"middle-operation-bar .",[1],"middle-star{-webkit-align-items:center;align-items:center;background-color:initial!important;border:0!important;color:#666!important;display:-webkit-flex;display:flex;font-family:PingFangSC-Regular;font-size:",[0,26],";height:",[0,76],";-webkit-justify-content:center;justify-content:center;margin:0;width:",[0,216],"}\n.",[1],"page .",[1],"middle-operation-bar .",[1],"operation-bar-button::after{border:0}\n.",[1],"page .",[1],"middle-operation-bar .",[1],"middle-star .",[1],"middle-star-img{height:",[0,36],";margin-right:",[0,12],";width:",[0,36],"}\n.",[1],"page .",[1],"middle-operation-bar .",[1],"middle-shareto-wechat .",[1],"shareto-wechat-img{height:",[0,36],";margin-right:",[0,8],";width:",[0,36],"}\n.",[1],"page .",[1],"pgc-list{background:#fff;margin-top:",[0,16],"}\n.",[1],"page .",[1],"loadmore{color:#333;font-family:PingFangSC-Regular;font-size:",[0,30],";height:",[0,90],";letter-spacing:0;line-height:",[0,90],";vertical-align:middle}\n.",[1],"page .",[1],"tip{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,37],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,30],"}\n.",[1],"page .",[1],"tip .",[1],"tip-line1,.",[1],"page .",[1],"tip .",[1],"tip-line2{border-top:",[0,1]," solid #ccc;height:0;-webkit-transform:scale(1,.5);transform:scale(1,.5);width:",[0,80],"}\n.",[1],"page .",[1],"tip .",[1],"tip-line1{margin-right:",[0,14],"}\n.",[1],"page .",[1],"tip .",[1],"tip-line2{margin-left:",[0,14],"}\n.",[1],"page .",[1],"tip .",[1],"tip-text{color:#999;font-family:PingFangSC-Regular;font-size:",[0,26],";letter-spacing:0;line-height:",[0,37],"}\n.",[1],"page .",[1],"operation-bar{-webkit-align-items:center;align-items:center;background:#fff;bottom:0;box-shadow:inset 0 ",[0,1]," 0 0 #e6e6e6;display:-webkit-flex;display:flex;height:",[0,110],";left:0;margin-top:",[0,16],";padding-bottom:env(safe-area-inset-bottom);position:fixed;width:100%}\n.",[1],"page .",[1],"operation-bar .",[1],"start{display:-webkit-flex;display:flex;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,78],";width:",[0,160],"}\n.",[1],"page .",[1],"operation-bar .",[1],"start .",[1],"star-icon{height:",[0,40],";margin:",[0,23]," 0 ",[0,23]," ",[0,50],";width:",[0,40],"}\n.",[1],"page .",[1],"operation-bar .",[1],"start .",[1],"star-num{color:#666;font-family:PingFangSC-Regular;font-size:",[0,20],";height:",[0,28],";letter-spacing:0;margin-top:",[0,6],"}\n.",[1],"page .",[1],"operation-bar .",[1],"shareto-wechat{-webkit-align-items:center;align-items:center;background-color:#57bf6a!important;border-radius:",[0,40],";display:-webkit-flex;display:flex;height:",[0,80],";-webkit-justify-content:center;justify-content:center;margin-right:",[0,30],";width:100%}\n.",[1],"page .",[1],"operation-bar .",[1],"shareto-wechat .",[1],"shareto-wechat-img{height:",[0,36],";margin-right:",[0,15],";width:",[0,36],"}\n.",[1],"page .",[1],"operation-bar .",[1],"shareto-wechat .",[1],"shareto-wechat-text{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,28],";margin:0}\n.",[1],"page .",[1],"operation-bar .",[1],"operation-bar-button::after{border:none}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/pgc/index.wxss:1:851)",{path:"./pages/pgc/index.wxss"});
}