var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['dealerActivity/pages/h5/h5.json'] = {"usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['dealerActivity/pages/index/index.json'] = {"usingComponents":{"app-navigation":"../../../component/app-navigation/index","activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
		__wxAppCode__['dealerActivity/pages/selectCity/index.json'] = {"navigationStyle":"default","navigationBarTitleText":"选择城市","usingComponents":{"activity-open-float":"/component/activity/open-float/index","app-guide-add":"/component/app-guide-add/index","app-guide-addrule":"/component/app-guide-addrule/index","app-guide-contact":"/component/app-guide-contact/index","app-guide-resubscribe":"/component/app-guide-resubscribe/index","app-inquiry":"/component/app-inquiry-merge/index","app-load-more":"/component/app-load-more/index","app-navigation":"/component/app-navigation/index","app-network-failed":"/component/app-network-failed/index","app-privacy-policy":"/component/app-privacy-policy/index","app-privacy-setting":"/component/app-privacy-setting/index","app-share-popup":"/component/app-share-popup/index","app-user-login":"/component/app-user-login/index"}};
	;var __WXML_DEP__=__WXML_DEP__||{};var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11 || [];
__WXML_GLOBAL__.ops_set.$gwx11=z;
__WXML_GLOBAL__.ops_init.$gwx11=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx11();;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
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
setCssToHead(["[is\x3d\x22activity-package/miniprogram_npm/@vant/weapp/icon/index\x22]{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex;-webkit-justify-content:center;justify-content:center}\n[is\x3d\x22activity-package/miniprogram_npm/@vant/weapp/loading/index\x22]{font-size:0;line-height:1}\n[is\x3d\x22cyq/lib/ui/icon/index\x22]{-webkit-align-items:center;align-items:center;display:-webkit-inline-flex;display:inline-flex;-webkit-justify-content:center;justify-content:center}\n[is\x3d\x22cyq/lib/ui/loading/index\x22]{font-size:0;line-height:1}\n",])();setCssToHead([],undefined,{path:"./dealerActivity/app.wxss"})();;;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/dealerActivity/');$gwx11_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_0 || [];
function gz$gwx11_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_0=true;
var x=['./dealerActivity/pages/h5/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_0_1()
var oB=_n('web-view')
_rz(z,oB,'src',0,e,s,gg)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dealerActivity/pages/h5/h5.wxml'] = [$gwx11_XC_0, './dealerActivity/pages/h5/h5.wxml'];else __wxAppCode__['dealerActivity/pages/h5/h5.wxml'] = $gwx11_XC_0( './dealerActivity/pages/h5/h5.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dealerActivity/pages/h5/h5.wxss'] = setCssToHead([],undefined,{path:"./dealerActivity/pages/h5/h5.wxss"});
}$gwx11_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_1 || [];
function gz$gwx11_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([1,true])
Z([[7],[3,'navigationBackground']])
Z([[7],[3,'navBarTheme']])
Z([3,'nav__box'])
Z([3,'left'])
Z([3,'selectCityCick'])
Z([3,'navBar-left-city'])
Z([a,[3,' '],[[6],[[7],[3,'city']],[3,'cityname']],[3,' ']])
Z([3,'icon-city'])
Z([3,'scaleToFill'])
Z([3,'https://z.autoimg.cn/miniprogram_service/dealer4s/active/city-left-2.png'])
Z([3,'container-box'])
Z([a,[3,'padding-top:'],[[7],[3,'navigationBarHeight']],[3,'px']])
Z([3,'comment__swiper'])
Z([1,3000])
Z([3,'swiperChange'])
Z([[7],[3,'bannerList']])
Z([3,'index'])
Z([3,'comment__item'])
Z([3,'swiperTap'])
Z([3,'comment-item-img'])
Z([[7],[3,'item']])
Z(z[10])
Z([[6],[[7],[3,'item']],[3,'imageUrl']])
Z([3,'swiper-dots-cnt'])
Z([[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,1]])
Z([3,'swiper-dots'])
Z([3,'swiper-dots-box'])
Z([a,[3,'width:'],[[2,'*'],[1,9],[[6],[[7],[3,'bannerList']],[3,'length']]],z[13][3]])
Z([3,'swiper-dots-d'])
Z([a,[3,'left: '],[[2,'*'],[[7],[3,'bannerIndex']],[1,9]],z[13][3]])
Z([3,'recommended-box'])
Z([3,'recommended-img'])
Z(z[10])
Z([3,'https://z.autoimg.cn/miniprogram_service/dealer4s/active/recommended-img2.png'])
Z([3,' 到店了解最新优惠资讯 '])
Z([[7],[3,'list']])
Z(z[18])
Z([3,'recommendedClick'])
Z([3,'recommended-item'])
Z([[6],[[7],[3,'item']],[3,'appId']])
Z([[6],[[7],[3,'item']],[3,'dealerId']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'seriesList']],[1,0]],[3,'seriesId']])
Z([3,'recommend-dealer-info'])
Z([3,'recommend-dealer-info-img'])
Z(z[10])
Z([[6],[[7],[3,'item']],[3,'dealerImageUrl']])
Z([3,'recommend-dealer-right'])
Z([3,'recommend-dealer-right-btn'])
Z([3,' 进店 '])
Z([3,'recommend-dealer-right-jt'])
Z(z[10])
Z([3,'https://z.autoimg.cn/miniprogram_service/dealer4s/active/icon-jindian.png'])
Z([3,'recommend-dealer-title'])
Z([3,'recommend-dealer-title-text'])
Z([a,z[8][1],[[6],[[7],[3,'item']],[3,'dealerName']],z[8][1]])
Z([3,'recommend-dealer-address'])
Z([[6],[[6],[[7],[3,'item']],[3,'localtion']],[3,'distance']])
Z([3,'recommend-dealer-address-t1'])
Z([a,z[8][1],[[6],[[6],[[7],[3,'item']],[3,'localtion']],[3,'distance']],[3,'km ']])
Z(z[58])
Z([3,'recommend-dealer-address-t2'])
Z([3,'recommend-dealer-address-t3'])
Z([a,z[8][1],[[6],[[7],[3,'item']],[3,'dealerAddress']],z[8][1]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'tages']],[[6],[[6],[[7],[3,'item']],[3,'tages']],[3,'length']]])
Z([3,'recommend-dealer-tag'])
Z([3,'tagItem'])
Z([[6],[[7],[3,'item']],[3,'tages']])
Z(z[18])
Z([3,'recommend-dealer-tag-d'])
Z([a,z[8][1],[[6],[[7],[3,'tagItem']],[3,'tagName']],z[8][1]])
Z([3,'recommend-dealer-cnt'])
Z([[6],[[7],[3,'item']],[3,'seriesListLength']])
Z([3,'hot-series'])
Z([3,'hot-series-line'])
Z([3,'hot-series-title'])
Z([a,[3,' 店内热销'],[[6],[[7],[3,'item']],[3,'seriesListLength']],[3,'款车系 ']])
Z(z[75])
Z([3,'hot-series-list'])
Z([3,'seriesItem'])
Z([[6],[[7],[3,'item']],[3,'seriesList']])
Z(z[18])
Z([3,'hot-series-item'])
Z([3,'hot-series-item-img'])
Z(z[10])
Z([[6],[[7],[3,'seriesItem']],[3,'seriesImageUrl']])
Z([3,'hot-series-name'])
Z([a,z[8][1],[[6],[[7],[3,'seriesItem']],[3,'seriesName']],z[8][1]])
Z([3,'hot-series-price'])
Z([3,'hot-series-price-t'])
Z([3,' 指导价 '])
Z([3,'hot-series-price-t1'])
Z([3,'hot-series-price-sty1'])
Z([a,z[8][1],[[6],[[7],[3,'seriesItem']],[3,'minGuidePrice']],z[8][1]])
Z([3,' 万起 '])
Z([[6],[[7],[3,'item']],[3,'showMore']])
Z([3,'hot-series-more'])
Z([3,' 更多车系 '])
Z([3,'hot-series-more-jt'])
Z(z[10])
Z([3,'https://z.autoimg.cn/miniprogram_service/dealer4s/active/icon-jt-black.png'])
Z([[2,'=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]])
Z([3,'recommended-nodata'])
Z([3,'nodata-text'])
Z([3,'当前城市暂无商家推荐'])
Z([3,'otherCick'])
Z([3,'nodata-btn'])
Z([3,'查看其它城市商家'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_1=true;
var x=['./dealerActivity/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_1_1()
var oD=_n('view')
_rz(z,oD,'class',0,e,s,gg)
var fE=_n('view')
var cF=_mz(z,'app-navigation',['back',1,'background',1,'iconTheme',2],[],e,s,gg)
var hG=_mz(z,'view',['class',4,'slot',1],[],e,s,gg)
var oH=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var cI=_oz(z,8,e,s,gg)
_(oH,cI)
var oJ=_mz(z,'image',['class',9,'mode',1,'src',2],[],e,s,gg)
_(oH,oJ)
_(hG,oH)
_(cF,hG)
_(fE,cF)
_(oD,fE)
var lK=_mz(z,'view',['class',12,'style',1],[],e,s,gg)
var tM=_mz(z,'swiper',['autoplay',-1,'circular',-1,'class',14,'interval',1,'onChange',2],[],e,s,gg)
var eN=_v()
_(tM,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_n('swiper-item')
_rz(z,cT,'class',19,xQ,oP,gg)
var hU=_mz(z,'image',['bindtap',20,'class',1,'data-item',2,'mode',3,'src',4],[],xQ,oP,gg)
_(cT,hU)
_(oR,cT)
return oR
}
eN.wxXCkey=2
_2z(z,17,bO,e,s,gg,eN,'item','index','index')
_(lK,tM)
var oV=_n('view')
_rz(z,oV,'class',25,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,26,e,s,gg)){cW.wxVkey=1
var oX=_n('view')
_rz(z,oX,'class',27,e,s,gg)
var lY=_mz(z,'view',['class',28,'style',1],[],e,s,gg)
var aZ=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
_(lY,aZ)
_(oX,lY)
_(cW,oX)
}
cW.wxXCkey=1
_(lK,oV)
var t1=_n('view')
_rz(z,t1,'class',32,e,s,gg)
var e2=_mz(z,'image',['class',33,'mode',1,'src',2],[],e,s,gg)
_(t1,e2)
var b3=_oz(z,36,e,s,gg)
_(t1,b3)
_(lK,t1)
var o4=_v()
_(lK,o4)
var x5=function(f7,o6,c8,gg){
var o0=_mz(z,'view',['bindtap',39,'class',1,'data-appid',2,'data-dealerid',3,'data-seriesid',4],[],f7,o6,gg)
var cAB=_n('view')
_rz(z,cAB,'class',44,f7,o6,gg)
var oBB=_mz(z,'image',['class',45,'mode',1,'src',2],[],f7,o6,gg)
_(cAB,oBB)
var lCB=_n('view')
_rz(z,lCB,'class',48,f7,o6,gg)
var tEB=_n('view')
_rz(z,tEB,'class',49,f7,o6,gg)
var eFB=_oz(z,50,f7,o6,gg)
_(tEB,eFB)
var bGB=_mz(z,'image',['class',51,'mode',1,'src',2],[],f7,o6,gg)
_(tEB,bGB)
_(lCB,tEB)
var oHB=_n('view')
_rz(z,oHB,'class',54,f7,o6,gg)
var xIB=_n('view')
_rz(z,xIB,'class',55,f7,o6,gg)
var oJB=_oz(z,56,f7,o6,gg)
_(xIB,oJB)
_(oHB,xIB)
_(lCB,oHB)
var fKB=_n('view')
_rz(z,fKB,'class',57,f7,o6,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,58,f7,o6,gg)){cLB.wxVkey=1
var oNB=_n('view')
_rz(z,oNB,'class',59,f7,o6,gg)
var cOB=_oz(z,60,f7,o6,gg)
_(oNB,cOB)
_(cLB,oNB)
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,61,f7,o6,gg)){hMB.wxVkey=1
var oPB=_n('view')
_rz(z,oPB,'class',62,f7,o6,gg)
_(hMB,oPB)
}
var lQB=_n('view')
_rz(z,lQB,'class',63,f7,o6,gg)
var aRB=_oz(z,64,f7,o6,gg)
_(lQB,aRB)
_(fKB,lQB)
cLB.wxXCkey=1
hMB.wxXCkey=1
_(lCB,fKB)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,65,f7,o6,gg)){aDB.wxVkey=1
var tSB=_n('view')
_rz(z,tSB,'class',66,f7,o6,gg)
var eTB=_v()
_(tSB,eTB)
var bUB=function(xWB,oVB,oXB,gg){
var cZB=_n('view')
_rz(z,cZB,'class',70,xWB,oVB,gg)
var h1B=_oz(z,71,xWB,oVB,gg)
_(cZB,h1B)
_(oXB,cZB)
return oXB
}
eTB.wxXCkey=2
_2z(z,68,bUB,f7,o6,gg,eTB,'tagItem','index','index')
_(aDB,tSB)
}
aDB.wxXCkey=1
_(cAB,lCB)
_(o0,cAB)
var o2B=_n('view')
_rz(z,o2B,'class',72,f7,o6,gg)
var c3B=_v()
_(o2B,c3B)
if(_oz(z,73,f7,o6,gg)){c3B.wxVkey=1
var l5B=_n('view')
_rz(z,l5B,'class',74,f7,o6,gg)
var a6B=_n('view')
_rz(z,a6B,'class',75,f7,o6,gg)
_(l5B,a6B)
var t7B=_n('view')
_rz(z,t7B,'class',76,f7,o6,gg)
var e8B=_oz(z,77,f7,o6,gg)
_(t7B,e8B)
_(l5B,t7B)
var b9B=_n('view')
_rz(z,b9B,'class',78,f7,o6,gg)
_(l5B,b9B)
_(c3B,l5B)
}
var o0B=_n('view')
_rz(z,o0B,'class',79,f7,o6,gg)
var xAC=_v()
_(o0B,xAC)
var oBC=function(cDC,fCC,hEC,gg){
var cGC=_n('view')
_rz(z,cGC,'class',83,cDC,fCC,gg)
var oHC=_mz(z,'image',['class',84,'mode',1,'src',2],[],cDC,fCC,gg)
_(cGC,oHC)
var lIC=_n('view')
_rz(z,lIC,'class',87,cDC,fCC,gg)
var aJC=_oz(z,88,cDC,fCC,gg)
_(lIC,aJC)
_(cGC,lIC)
var tKC=_n('view')
_rz(z,tKC,'class',89,cDC,fCC,gg)
var eLC=_n('view')
_rz(z,eLC,'class',90,cDC,fCC,gg)
var bMC=_oz(z,91,cDC,fCC,gg)
_(eLC,bMC)
_(tKC,eLC)
var oNC=_n('view')
_rz(z,oNC,'class',92,cDC,fCC,gg)
var xOC=_n('view')
_rz(z,xOC,'class',93,cDC,fCC,gg)
var oPC=_oz(z,94,cDC,fCC,gg)
_(xOC,oPC)
_(oNC,xOC)
var fQC=_oz(z,95,cDC,fCC,gg)
_(oNC,fQC)
_(tKC,oNC)
_(cGC,tKC)
_(hEC,cGC)
return hEC
}
xAC.wxXCkey=2
_2z(z,81,oBC,f7,o6,gg,xAC,'seriesItem','index','index')
_(o2B,o0B)
var o4B=_v()
_(o2B,o4B)
if(_oz(z,96,f7,o6,gg)){o4B.wxVkey=1
var cRC=_n('view')
_rz(z,cRC,'class',97,f7,o6,gg)
var hSC=_oz(z,98,f7,o6,gg)
_(cRC,hSC)
var oTC=_mz(z,'image',['class',99,'mode',1,'src',2],[],f7,o6,gg)
_(cRC,oTC)
_(o4B,cRC)
}
c3B.wxXCkey=1
o4B.wxXCkey=1
_(o0,o2B)
_(c8,o0)
return c8
}
o4.wxXCkey=2
_2z(z,37,x5,e,s,gg,o4,'item','index','index')
var aL=_v()
_(lK,aL)
if(_oz(z,102,e,s,gg)){aL.wxVkey=1
var cUC=_n('view')
_rz(z,cUC,'class',103,e,s,gg)
var oVC=_n('view')
_rz(z,oVC,'class',104,e,s,gg)
var lWC=_oz(z,105,e,s,gg)
_(oVC,lWC)
_(cUC,oVC)
var aXC=_mz(z,'view',['bindtap',106,'class',1],[],e,s,gg)
var tYC=_oz(z,108,e,s,gg)
_(aXC,tYC)
_(cUC,aXC)
_(aL,cUC)
}
aL.wxXCkey=1
_(oD,lK)
_(r,oD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dealerActivity/pages/index/index.wxml'] = [$gwx11_XC_1, './dealerActivity/pages/index/index.wxml'];else __wxAppCode__['dealerActivity/pages/index/index.wxml'] = $gwx11_XC_1( './dealerActivity/pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dealerActivity/pages/index/index.wxss'] = setCssToHead([".",[1],"container{background:#fafafa url(\x22https://z.autoimg.cn/miniprogram_service/dealer4s/active/active-bg.png\x22) no-repeat;background-size:contain;min-height:100vh}\n.",[1],"navBar-left-city{-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex;font-size:",[0,34],";font-weight:500;margin-left:",[0,40],";width:100%}\n.",[1],"icon-city{height:",[0,14],";margin-left:",[0,9],";width:",[0,14],"}\n.",[1],"container-box{padding:0 ",[0,20],"}\n.",[1],"comment__item,.",[1],"comment__swiper{height:",[0,160],"}\n.",[1],"comment-item-img{border-radius:",[0,16],";height:",[0,160],";width:100%}\n.",[1],"swiper-dots{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"swiper-dots-cnt{margin-bottom:",[0,29],";margin-top:",[0,14],"}\n.",[1],"swiper-dots-box{background:rgba(0,0,0,.2)}\n.",[1],"swiper-dots-box,.",[1],"swiper-dots-d{border-radius:2px;height:4px;position:relative}\n.",[1],"swiper-dots-d{background:#fff;width:9px}\n.",[1],"hot-active{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"hot-active-img{height:",[0,48],";width:",[0,186],"}\n.",[1],"portrait-box{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"portrait-img{background:#fff;border-radius:",[0,20],";box-sizing:border-box;height:",[0,40],";margin-left:",[0,-20],";padding:",[0,2],";position:relative;width:",[0,40],"}\n.",[1],"portrait-img-i{border-radius:",[0,18],";height:",[0,36],";width:",[0,36],"}\n.",[1],"portrait-text{color:#fff;font-size:",[0,28],";font-weight:500;margin-left:",[0,4],"}\n.",[1],"brand-list{display:-webkit-flex;display:flex;height:",[0,76],";margin-top:",[0,20],"}\n.",[1],"brand-list-item{background:#ffd2cc;border-radius:",[0,8],";height:",[0,56],";margin-right:",[0,16],";padding:0 ",[0,20],";position:relative}\n.",[1],"brand-list-item,.",[1],"brand-list-item-imgbox{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-shrink:0;flex-shrink:0;-webkit-justify-content:center;justify-content:center}\n.",[1],"brand-list-item-imgbox{background:#fff;border-radius:",[0,20],";height:",[0,40],";width:",[0,40],"}\n.",[1],"brand-list-item-img{height:",[0,30],";width:",[0,30],"}\n.",[1],"brand-list-item-name{color:#111e36;-webkit-flex-shrink:0;flex-shrink:0;font-size:",[0,24],";margin-left:",[0,8],"}\n.",[1],"brand-list-cnt{position:relative}\n.",[1],"brand-list-cnt-rbg{background-image:linear-gradient(269deg,#fe6a4b 1%,hsla(7,100%,90%,0) 82%);border-radius:",[0,8]," 0 0 ",[0,8],";height:",[0,56],";pointer-events:none;position:absolute;right:-1px;top:0;width:",[0,52],"}\n.",[1],"brand-list-item-active{background:#fff}\n.",[1],"brand-list-jt{bottom:",[0,-16],";height:",[0,24],";left:50%;position:absolute;-webkit-transform:translateX(-50%) rotate(90deg);transform:translateX(-50%) rotate(90deg);width:",[0,15],"}\n.",[1],"active-list{display:-webkit-flex;display:flex;height:",[0,582],";margin-bottom:",[0,40],"}\n.",[1],"active-list-item{background-color:#fff;border-radius:",[0,16],";box-sizing:border-box;height:",[0,582],";margin-right:",[0,16],";padding:0 ",[0,24],";width:",[0,558],"}\n.",[1],"active-list-item,.",[1],"active-time{-webkit-flex-shrink:0;flex-shrink:0}\n.",[1],"active-time{font-size:",[0,28],";font-weight:600;height:",[0,76],";line-height:",[0,76],"}\n.",[1],"active-time,.",[1],"active-time-span{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"active-time-span{background:#fe5b19;border-radius:",[0,4],";color:#fff;font-size:",[0,24],";font-weight:700;height:",[0,32],";line-height:",[0,32],";margin:0 ",[0,4],";width:",[0,30],"}\n.",[1],"active-img{border-radius:",[0,16],";height:",[0,313],";width:100%}\n.",[1],"active-title{color:#111e36;font-size:",[0,30],";font-weight:600;overflow:hidden;padding:",[0,24]," ",[0,0]," ",[0,12],";text-overflow:ellipsis;white-space:nowrap}\n.",[1],"active-bottom{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"active-price,.",[1],"active-price-t1{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex}\n.",[1],"active-price-t1{color:#fe3221;font-size:",[0,24],";font-weight:500}\n.",[1],"active-price-big{font-size:",[0,44],";font-weight:700;-webkit-transform:translateY(",[0,6],");transform:translateY(",[0,6],")}\n.",[1],"active-price-t2{color:#666d7f;font-size:",[0,24],";margin-left:",[0,10],";text-decoration:line-through}\n.",[1],"active-price-t2,.",[1],"dealer-info{display:-webkit-flex;display:flex}\n.",[1],"dealer-info{-webkit-align-items:center;align-items:center;margin-top:",[0,18],"}\n.",[1],"dealer-info-img{border-radius:",[0,24],";height:",[0,28],";margin-right:",[0,7],";width:",[0,28],"}\n.",[1],"dealer-info-name{color:#464e64;font-size:",[0,24],"}\n.",[1],"dealer-info-jt{height:",[0,14],";margin-left:",[0,10],";width:",[0,8],"}\n.",[1],"active-bottom-btn{background-image:linear-gradient(180deg,#ff6531 44%,#ff4629);border-radius:",[0,8],";font-size:",[0,28],";font-weight:500;height:",[0,72],";-webkit-justify-content:center;justify-content:center;width:",[0,170],"}\n.",[1],"active-bottom-btn,.",[1],"recommended-box{-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex}\n.",[1],"recommended-box{font-size:",[0,24],";margin-bottom:",[0,16],"}\n.",[1],"recommended-img{height:",[0,48],";width:",[0,186],"}\n.",[1],"recommended-item{background-image:linear-gradient(180deg,#fff2e9,#ffece4 22%,#ffe3d8);border-radius:",[0,24],";margin-bottom:",[0,20],";padding:",[0,30]," ",[0,0]," ",[0,14],"}\n.",[1],"recommend-dealer-info{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-bottom:",[0,16],";padding-left:",[0,24],"}\n.",[1],"recommend-dealer-info-img{border-radius:",[0,8],";-webkit-flex-shrink:0;flex-shrink:0;height:",[0,135],";margin-right:",[0,23],";width:",[0,180],"}\n.",[1],"recommend-dealer-right{-webkit-flex:1;flex:1;overflow:hidden;padding-right:",[0,120],";position:relative}\n.",[1],"recommend-dealer-title{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"recommend-dealer-t-img{-webkit-flex-shrink:0;flex-shrink:0;height:",[0,42],";margin-right:",[0,4],";width:",[0,42],"}\n.",[1],"recommend-dealer-title-text{color:#111e36;font-size:",[0,32],";font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"recommend-dealer-address{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;margin-top:",[0,20],"}\n.",[1],"recommend-dealer-address-t1{color:#666d7f;-webkit-flex-shrink:0;flex-shrink:0;font-size:",[0,24],";font-weight:500}\n.",[1],"recommend-dealer-address-t2{background:#828ca0;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,24],";margin:",[0,0]," ",[0,8],";opacity:.6;width:1px}\n.",[1],"recommend-dealer-address-t3{color:#666d7f;font-size:",[0,24],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"recommend-dealer-tag{display:-webkit-flex;display:flex;margin-top:",[0,15],"}\n.",[1],"recommend-dealer-tag-d{background:#fff6f2;border-radius:",[0,4],";color:#111e36;-webkit-flex-shrink:0;flex-shrink:0;font-size:",[0,22],";height:",[0,34],";margin-right:",[0,10],";padding:",[0,0]," ",[0,10],"}\n.",[1],"recommend-dealer-right-btn,.",[1],"recommend-dealer-tag-d{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"recommend-dealer-right-btn{background-image:linear-gradient(90deg,#ff6531 2%,#ff4629 99%);border-radius:",[0,28]," ",[0,0]," ",[0,0]," ",[0,28],";color:#fff;font-size:",[0,24],";font-weight:600;height:",[0,56],";-webkit-justify-content:center;justify-content:center;position:absolute;right:",[0,0],";top:",[0,0],";width:",[0,104],"}\n.",[1],"recommend-dealer-right-jt{height:",[0,18],";margin-left:",[0,8],";width:",[0,10],"}\n.",[1],"recommend-dealer-activity{background:#fff7f4;border-radius:",[0,8],";height:",[0,60],";margin-top:",[0,30],";padding:",[0,0]," ",[0,20],"}\n.",[1],"recommend-dealer-activity,.",[1],"recommend-dealer-activity-t1{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"recommend-dealer-activity-t1{background-image:linear-gradient(0deg,#ff4729,#f60);border-radius:",[0,4],";color:#fff;-webkit-flex-shrink:0;flex-shrink:0;font-size:",[0,22],";font-weight:600;height:",[0,32],";-webkit-justify-content:center;justify-content:center;margin-right:",[0,10],";width:",[0,60],"}\n.",[1],"recommend-dealer-cnt{padding:",[0,0]," ",[0,20],"}\n.",[1],"recommend-dealer-activity-t2{color:#111e36;-webkit-flex:1;flex:1;font-size:",[0,24],";font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"recommend-dealer-activity-t3{-webkit-align-items:center;align-items:center;color:#464e64;display:-webkit-flex;display:flex;-webkit-flex-shrink:0;flex-shrink:0;font-size:",[0,22],";font-weight:700;margin-left:",[0,20],";text-align:center}\n.",[1],"recommend-dealer-activity-jt{height:",[0,17],";margin-left:",[0,10],";width:",[0,10],"}\n.",[1],"hot-series{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;padding:",[0,20]," ",[0,0]," ",[0,26],"}\n.",[1],"hot-series-title{color:#111e36;font-size:",[0,28],";font-weight:600;margin:",[0,0]," ",[0,18],"}\n.",[1],"hot-series-line{border-top:1px dotted rgba(32,108,254,.2);width:",[0,100],"}\n.",[1],"hot-series-list{display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;-webkit-justify-content:space-between;justify-content:space-between}\n.",[1],"hot-series-item{-webkit-align-items:center;align-items:center;background:#fff url(\x22https://z.autoimg.cn/miniprogram_service/dealer4s/active/series-bg.png\x22) no-repeat;background-position:",[0,13]," ",[0,70],";background-size:",[0,296]," ",[0,129],";border-radius:",[0,12],";display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,304],";margin-bottom:",[0,16],";position:relative;width:",[0,324],"}\n.",[1],"hot-series-item-img{height:",[0,164],";margin:",[0,10]," ",[0,0],";width:",[0,220],"}\n.",[1],"hot-series-name{color:#111e36;font-size:",[0,32],";font-weight:500;text-align:center}\n.",[1],"hot-series-price{margin-top:",[0,25],"}\n.",[1],"hot-series-price,.",[1],"hot-series-price-t1{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex}\n.",[1],"hot-series-price-t1{color:#f60;font-size:",[0,24],";font-weight:500}\n.",[1],"hot-series-price-sty1{font-family:DIN Alternate Bold;font-size:",[0,32],";font-weight:700;line-height:",[0,32],";margin-right:",[0,3],"}\n.",[1],"hot-series-price-t{color:#666d7f;font-size:",[0,22],";margin-right:",[0,10],"}\n.",[1],"hot-series-price-t2{-webkit-align-items:center;align-items:center;color:#0c8;display:-webkit-flex;display:flex;font-size:",[0,24],";font-weight:600;margin-left:",[0,12],"}\n.",[1],"hot-series-price-sty2{font-size:",[0,28],";font-weight:600}\n.",[1],"hot-series-price-jj{height:",[0,22],";margin-right:",[0,2],";width:",[0,22],"}\n.",[1],"hot-series-more{-webkit-align-items:center;align-items:center;color:#111e36;display:-webkit-flex;display:flex;font-size:",[0,24],";font-weight:500;-webkit-justify-content:center;justify-content:center;margin-bottom:",[0,16],";margin-top:",[0,10],";text-align:center}\n.",[1],"hot-series-more-jt{height:",[0,14],";margin-left:",[0,10],";width:",[0,8],"}\n.",[1],"recommended-nodata{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;padding:",[0,160]," ",[0,60]," ",[0,0],"}\n.",[1],"nodata-text{color:#fff;font-size:",[0,36],";padding-bottom:",[0,160],"}\n.",[1],"nodata-btn{-webkit-align-items:center;align-items:center;background:linear-gradient(90deg,#09f,#08f);border-radius:",[0,4],";color:#fff;display:-webkit-flex;display:flex;font-size:",[0,28],";height:",[0,96],";-webkit-justify-content:center;justify-content:center;width:100%}\n",],undefined,{path:"./dealerActivity/pages/index/index.wxss"});
}$gwx11_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_2 || [];
function gz$gwx11_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'bottom65'],[1,'']]])
Z([3,'searching'])
Z([3,'search-box'])
Z([[2,'?:'],[[2,'!'],[[7],[3,'searchStart']]],[1,'inputToSearch'],[1,'']])
Z([3,'search-box__action'])
Z([3,'search-box__action__medium'])
Z([3,'https://s.autoimg.cn/miniprogram/dealer/common/icon-search.png'])
Z([3,'searchBlur'])
Z([3,'searchConfirm'])
Z([3,'searchFocus'])
Z([3,'searchInput'])
Z([a,[3,'search-box__action__input '],[[2,'?:'],[[7],[3,'searchStart']],[1,'searchStart'],[1,'']]])
Z([3,'search'])
Z([3,'32'])
Z([3,'搜索城市'])
Z([3,'color: #b2b2b2;'])
Z([3,'searched'])
Z([[2,'!'],[[6],[[7],[3,'searchedCitys']],[3,'length']]])
Z([[7],[3,'searchedCitys']])
Z([3,'index'])
Z([3,'selectCity'])
Z([3,'searched__cityname'])
Z([[7],[3,'item']])
Z([a,[3,' '],[[6],[[7],[3,'item']],[3,'cityName']],[3,' ']])
Z([3,'city-scroll'])
Z([3,'onScroll'])
Z([[7],[3,'current']])
Z([3,'citys-wrap'])
Z([[7],[3,'cityList']])
Z(z[19])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'letter']],[1,'定']])
Z([3,'city__item__into  letter__item'])
Z([3,'ding'])
Z([3,' 定位城市 '])
Z(z[20])
Z([3,'city__location'])
Z([[7],[3,'location']])
Z([a,z[23][1],[[6],[[7],[3,'location']],[3,'cityName']],z[23][1]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'letter']],[1,'热']])
Z(z[31])
Z([3,'re'])
Z([3,'热门城市'])
Z([3,'city-listbox'])
Z(z[19])
Z([3,'city'])
Z([[6],[[7],[3,'item']],[3,'cityInfo']])
Z(z[19])
Z(z[20])
Z([3,'city__item__name'])
Z([[7],[3,'city']])
Z([a,z[23][1],[[6],[[7],[3,'city']],[3,'cityName']],z[23][1]])
Z([3,'city__item__into letter__item'])
Z([[6],[[7],[3,'item']],[3,'letter']])
Z([a,[[6],[[7],[3,'item']],[3,'letter']]])
Z(z[42])
Z(z[19])
Z(z[44])
Z(z[45])
Z(z[19])
Z(z[20])
Z(z[48])
Z(z[49])
Z([a,z[23][1],z[50][2],z[23][1]])
Z([3,'intoViewEnd'])
Z([3,'intoViewStart'])
Z(z[64])
Z([3,'anchor-bar__wrp wx-flex'])
Z([3,'anchor-bar wx-flex__item'])
Z([3,'anchor-list'])
Z([3,'alpha'])
Z([[7],[3,'quickList']])
Z(z[19])
Z([a,[3,'anchor-item '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'current']],[[7],[3,'alpha']]],[[2,'&&'],[[2,'=='],[[7],[3,'current']],[1,'ding']],[[2,'=='],[[7],[3,'alpha']],[1,'定']]]],[[2,'&&'],[[2,'=='],[[7],[3,'current']],[1,'re']],[[2,'=='],[[7],[3,'alpha']],[1,'热']]]],[[2,'?:'],[[7],[3,'touching']],[1,'selected tapped'],[1,'selected']],[1,'']]])
Z([[7],[3,'alpha']])
Z([3,'anchor-item__inner'])
Z([a,[[7],[3,'alpha']]])
Z([3,'anchor-item__pop'])
Z([a,z[75][1]])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_2=true;
var x=['./dealerActivity/pages/selectCity/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_2_1()
var b1C=_n('view')
_rz(z,b1C,'class',0,e,s,gg)
var o2C=_n('view')
_rz(z,o2C,'class',1,e,s,gg)
var x3C=_n('view')
_rz(z,x3C,'class',2,e,s,gg)
var o4C=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var f5C=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(o4C,f5C)
var c6C=_mz(z,'input',['bindblur',7,'bindconfirm',1,'bindfocus',2,'bindinput',3,'class',4,'confirmType',5,'maxlength',6,'placeholder',7,'placeholderStyle',8],[],e,s,gg)
_(o4C,c6C)
_(x3C,o4C)
_(o2C,x3C)
_(b1C,o2C)
var h7C=_mz(z,'view',['class',16,'hidden',1],[],e,s,gg)
var o8C=_v()
_(h7C,o8C)
var c9C=function(lAD,o0C,aBD,gg){
var eDD=_mz(z,'view',['bindtap',20,'class',1,'data-item',2],[],lAD,o0C,gg)
var bED=_oz(z,23,lAD,o0C,gg)
_(eDD,bED)
_(aBD,eDD)
return aBD
}
o8C.wxXCkey=2
_2z(z,18,c9C,e,s,gg,o8C,'item','index','index')
_(b1C,h7C)
var oFD=_mz(z,'scroll-view',['scrollY',-1,'class',24,'onScroll',1,'scrollIntoView',2],[],e,s,gg)
var xGD=_n('view')
_rz(z,xGD,'class',27,e,s,gg)
var oHD=_v()
_(xGD,oHD)
var fID=function(hKD,cJD,oLD,gg){
var oND=_v()
_(oLD,oND)
if(_oz(z,30,hKD,cJD,gg)){oND.wxVkey=1
var lOD=_mz(z,'view',['class',31,'id',1],[],hKD,cJD,gg)
var aPD=_oz(z,33,hKD,cJD,gg)
_(lOD,aPD)
var tQD=_mz(z,'view',['bindtap',34,'class',1,'data-item',2],[],hKD,cJD,gg)
var eRD=_oz(z,37,hKD,cJD,gg)
_(tQD,eRD)
_(lOD,tQD)
_(oND,lOD)
}
else if(_oz(z,38,hKD,cJD,gg)){oND.wxVkey=2
var bSD=_mz(z,'view',['class',39,'id',1],[],hKD,cJD,gg)
var oTD=_oz(z,41,hKD,cJD,gg)
_(bSD,oTD)
_(oND,bSD)
var xUD=_n('view')
_rz(z,xUD,'class',42,hKD,cJD,gg)
var oVD=_v()
_(xUD,oVD)
var fWD=function(hYD,cXD,oZD,gg){
var o2D=_mz(z,'view',['bindtap',47,'class',1,'data-item',2],[],hYD,cXD,gg)
var l3D=_oz(z,50,hYD,cXD,gg)
_(o2D,l3D)
_(oZD,o2D)
return oZD
}
oVD.wxXCkey=2
_2z(z,45,fWD,hKD,cJD,gg,oVD,'city','index','index')
_(oND,xUD)
}
else{oND.wxVkey=3
var a4D=_mz(z,'view',['class',51,'id',1],[],hKD,cJD,gg)
var t5D=_oz(z,53,hKD,cJD,gg)
_(a4D,t5D)
_(oND,a4D)
var e6D=_n('view')
_rz(z,e6D,'class',54,hKD,cJD,gg)
var b7D=_v()
_(e6D,b7D)
var o8D=function(o0D,x9D,fAE,gg){
var hCE=_mz(z,'view',['bindtap',59,'class',1,'data-item',2],[],o0D,x9D,gg)
var oDE=_oz(z,62,o0D,x9D,gg)
_(hCE,oDE)
_(fAE,hCE)
return fAE
}
b7D.wxXCkey=2
_2z(z,57,o8D,hKD,cJD,gg,b7D,'city','index','index')
_(oND,e6D)
}
oND.wxXCkey=1
return oLD
}
oHD.wxXCkey=2
_2z(z,28,fID,e,s,gg,oHD,'item','index','index')
_(oFD,xGD)
_(b1C,oFD)
_(r,b1C)
var cEE=_mz(z,'view',['catchTouchEnd',63,'catchTouchMove',1,'catchTouchStart',2,'class',3],[],e,s,gg)
var oFE=_n('view')
_rz(z,oFE,'class',67,e,s,gg)
var lGE=_n('view')
_rz(z,lGE,'class',68,e,s,gg)
var aHE=_v()
_(lGE,aHE)
var tIE=function(bKE,eJE,oLE,gg){
var oNE=_mz(z,'view',['class',72,'data-alpha',1],[],bKE,eJE,gg)
var fOE=_n('view')
_rz(z,fOE,'class',74,bKE,eJE,gg)
var cPE=_oz(z,75,bKE,eJE,gg)
_(fOE,cPE)
_(oNE,fOE)
var hQE=_n('view')
_rz(z,hQE,'class',76,bKE,eJE,gg)
var oRE=_oz(z,77,bKE,eJE,gg)
_(hQE,oRE)
_(oNE,hQE)
_(oLE,oNE)
return oLE
}
aHE.wxXCkey=2
_2z(z,70,tIE,e,s,gg,aHE,'alpha','index','index')
_(oFE,lGE)
_(cEE,oFE)
_(r,cEE)
var cSE=_n('app-privacy-setting')
_rz(z,cSE,'id',78,e,s,gg)
_(r,cSE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dealerActivity/pages/selectCity/index.wxml'] = [$gwx11_XC_2, './dealerActivity/pages/selectCity/index.wxml'];else __wxAppCode__['dealerActivity/pages/selectCity/index.wxml'] = $gwx11_XC_2( './dealerActivity/pages/selectCity/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dealerActivity/pages/selectCity/index.wxss'] = setCssToHead([".",[1],"cnt{height:100vh;max-height:100vh;width:100vw}\n.",[1],"cnt.",[1],"bottom65{box-sizing:border-box;padding:0 0 ",[0,65],"}\n.",[1],"city-scroll{background-color:#fff;height:100%;width:100%}\n.",[1],"city__location{color:#3c78ff;font-size:",[0,32],";margin-left:",[0,30],"}\n.",[1],"citys-wrap{padding:0 ",[0,30],"}\n.",[1],"city__item__into{-webkit-align-items:center;align-items:center;color:#111e36;font-size:",[0,26],";line-height:",[0,76],"}\n.",[1],"city-listbox,.",[1],"city__item__into{display:-webkit-flex;display:flex}\n.",[1],"city-listbox{-webkit-flex-wrap:wrap;flex-wrap:wrap}\n.",[1],"city__item__name{-webkit-align-items:center;align-items:center;border:.5px solid #e6ebf5;box-sizing:border-box;color:#111e36;display:-webkit-flex;display:flex;font-size:",[0,32],";height:",[0,100],";-webkit-justify-content:center;justify-content:center;margin:-1px 0 0 -1px;width:33.333%}\n.",[1],"city__item__name.",[1],"active{color:#2873ff;font-weight:700}\n.",[1],"searching{position:relative}\n.",[1],"search-box,.",[1],"searching{height:",[0,100],";width:100%}\n.",[1],"search-box{background-color:#fff;box-sizing:border-box;left:0;padding:",[0,22]," ",[0,30],";position:absolute;top:0;z-index:200}\n.",[1],"search-box__action{-webkit-align-items:center;align-items:center;background-color:#f8f8f8;border-radius:",[0,50],";color:#999;display:-webkit-flex;display:flex;font-size:",[0,24],";height:100%;-webkit-justify-content:center;justify-content:center;width:100%}\n.",[1],"search-box__action__medium{height:",[0,24],";width:",[0,24],"}\n.",[1],"search-box__action__input{background:transparent;color:#000;display:-webkit-inline-flex;display:inline-flex;font-size:",[0,26],";margin-left:",[0,10],";min-width:",[0,100],";width:",[0,120],"}\n.",[1],"searchStart{-webkit-flex:1;flex:1;max-width:100%}\n.",[1],"searched{background-color:#fff;box-sizing:border-box;height:100vh;left:0;padding:0 ",[0,30]," ",[0,100],";position:fixed;top:",[0,100],";width:100vw;z-index:200}\n.",[1],"searched__cityname{border-bottom:1px solid #eee;color:#111e36;font-size:",[0,32],";line-height:",[0,100],"}\n.",[1],"fixed-right{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:80vh;position:fixed;right:0;top:50%;-webkit-transform:translateY(-53%);transform:translateY(-53%);width:",[0,80],"}\n.",[1],"quick-item{color:#7e8da6;-webkit-flex:1;flex:1;font-size:",[0,20],";padding-left:",[0,40],"}\n.",[1],"quick-item,.",[1],"quick-item .",[1],"item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"quick-item .",[1],"item{border-radius:50%;height:",[0,32],";position:relative;width:",[0,32],"}\n.",[1],"quick-item .",[1],"item--checked{background-color:#3c78ff;color:#fff}\n.",[1],"quick-item .",[1],"item .",[1],"tips{-webkit-align-items:center;align-items:center;box-sizing:border-box;color:#fff;display:-webkit-flex;display:flex;font-size:",[0,64],";height:",[0,100],";-webkit-justify-content:center;justify-content:center;margin-top:",[0,-50],";padding-right:",[0,20],";position:absolute;right:",[0,50],";top:50%;width:",[0,120],"}\n.",[1],"quick-item .",[1],"item .",[1],"tips .",[1],"img{height:100%;left:0;position:absolute;top:0;width:100%;z-index:-1}\n.",[1],"quickjump__tips{background-color:rgba(0,0,0,.6);color:#fff;font-size:",[0,100],";height:",[0,160],";-webkit-justify-content:center;justify-content:center;left:50%;margin:",[0,-80]," 0 0 ",[0,-80],";position:fixed;top:50%;width:",[0,160],"}\n.",[1],"quickjump__tips,.",[1],"wx-flex{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"wx-flex__item{-webkit-flex:1;flex:1}\n.",[1],"anchor-bar__wrp{color:#7e8da6;position:fixed;right:0;top:50%;-webkit-transform:translateY(-53%);transform:translateY(-53%);z-index:500}\n.",[1],"anchor-item{font-size:0;position:relative;text-align:center}\n.",[1],"anchor-item__inner{border-radius:50%;display:inline-block;font-size:",[0,20],";height:",[0,32],";line-height:",[0,32],";margin:",[0,2]," auto;width:",[0,32],"}\n.",[1],"tapped .",[1],"anchor-item__pop{display:block}\n.",[1],"anchor-item__pop{background-color:#c9c9c9;border-radius:50%;color:#fff;display:none;font-size:",[0,64],";height:",[0,100],";line-height:",[0,100],";right:",[0,80],";width:",[0,100],"}\n.",[1],"anchor-item__pop,.",[1],"anchor-item__pop:after{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"anchor-item__pop:after{border:",[0,40]," solid transparent;border-left-color:#c9c9c9;content:\x22\x22;display:block;height:0;left:",[0,80],";width:0}\n.",[1],"anchor-item.",[1],"selected .",[1],"anchor-item__inner{background-color:#3c78ff;color:#fff}\n",],undefined,{path:"./dealerActivity/pages/selectCity/index.wxss"});
}