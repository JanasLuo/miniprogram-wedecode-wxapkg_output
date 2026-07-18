var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/assistModal/modal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/assistWarnModal/modal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/helperModal/modal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/lottery/auto-dialog/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/lottery/index',{"component":true,"usingComponents":{"lottery-result-dialog":"./result-dialog/index","lottery-times-panel":"./times-panel/index","reward-detail":"./reward-detail/index","modal":"../modal/modal","helper-modal":"../helperModal/modal","assist-warning":"../assistWarnModal/modal","auto-dialog":"./auto-dialog/index"}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/lottery/result-dialog/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/lottery/reward-detail/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/lottery/times-panel/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/lotteryList/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/modal/modal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/resourceBanner/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/retainModal/modal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/components/winner/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/index',{"usingComponents":{"nav-bar":"../../../components/nav-bar/nav-bar","winner-comp":"./components/winner/index","lottery-comp":"./components/lottery/index","lottery-list":"./components/lotteryList/index","retain-modal":"./components/retainModal/modal","resource-banner":"./components/resourceBanner/index","modal":"./components/modal/modal","assist-modal":"./components/assistModal/modal"},"navigationStyle":"custom","navigationBarTextStyle":"white","backgroundColor":"#2B0559"});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/pages/list/index',{"navigationBarTitleText":"中奖晒单","enablePullDownRefresh":true,"disableScroll":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/marketing/lucky-coming/pages/records/index',{"navigationBarTitleText":"中奖记录","usingComponents":{}});/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73 || [];
__WXML_GLOBAL__.ops_set.$gwx73=z;
__WXML_GLOBAL__.ops_init.$gwx73=true;
var nv_require=function(){var nnm={"p_./pages/marketing/lucky-coming/components/lottery/common.wxs":np_0,"p_./pages/marketing/lucky-coming/pages/list/index.wxs":np_1,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/marketing/lucky-coming/components/assistModal/modal.wxml']={};
f_['./pages/marketing/lucky-coming/components/assistModal/modal.wxml']['tools'] =f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] || nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
f_['./pages/marketing/lucky-coming/components/assistModal/modal.wxml']['tools']();

f_['./pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml']={};
f_['./pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml']['tools'] =f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] || nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
f_['./pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml']['tools']();

f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] = nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_buttonName = (function (nv_type){switch(nv_parseInt(nv_type)){case 1:return('去下单领取');case 3:return('去下单领取');case 4:return('去使用');case 2:return('好运再来一发');default:return('好运再来一发');}});var nv_formatGrade = (function (nv_grade){switch(nv_parseInt(nv_grade)){case 0:return('特等奖');case 1:return('一等奖');case 2:return('二等奖');case 3:return('三等奖');case 4:return('四等奖');case 5:return('五等奖');case 6:return('六等奖');case 7:return('七等奖');case 8:return('八等奖');case 9:return('九等奖');case 10:return('十等奖');default:return(nv_grade);}});var nv_poolFreeSupport = (function (nv_currentPool){return(nv_currentPool && nv_currentPool.nv_freeDrawInfo && nv_currentPool.nv_freeDrawInfo.nv_isFreeDrawTask)});var nv_poolCanFree = (function (nv_currentPool){return(nv_currentPool && nv_currentPool.nv_freeDrawInfo && nv_currentPool.nv_freeDrawInfo.nv_isFreeDrawTask && nv_currentPool.nv_freeDrawInfo.nv_remainFreeTime > 0 && !nv_currentPool.nv_freeDrawInfo.nv_freeDraw)});var nv_poolRealFree = (function (nv_currentPool){return(nv_currentPool && nv_currentPool.nv_freeDrawInfo && nv_currentPool.nv_freeDrawInfo.nv_freeDraw)});var nv_assistPoolDisabled = (function (nv_currentPool){return(nv_currentPool && (!nv_currentPool.nv_isUsable && nv_currentPool.nv_assistInfo.nv_assistStatus != 2 && nv_currentPool.nv_assistInfo.nv_assistStatus != 4))});var nv_showGuide = (function (nv_data){if (!nv_data.nv_showNewUserGuide){nv_console.nv_log('开关关闭，指引关闭');return(false)};if (!nv_data.nv_isLogin){nv_console.nv_log('用户未登录，指引开启');return(true)};if (!nv_data.nv_isLogin){nv_console.nv_log('用户未登录，指引开启');return(true)};if (!nv_data.nv_isNewUser){nv_console.nv_log('用户非新用户，指引关闭');return(false)};if (nv_data.nv_currentIndex === 0){nv_console.nv_log('用户新用户，且当前奖池序号为0，指引开启');return(true)};nv_console.nv_log('用户新用户，且当前奖池序号不为0',nv_poolFreeSupport(nv_data.nv_currentPool));return(nv_poolFreeSupport(nv_data.nv_currentPool))});var nv_formatterTimer = (function (nv_countdown){var nv_result = ({});if (nv_countdown >= 0){nv_result.nv_hours = (Math.nv_floor(nv_countdown / 3600)) < 10 ? '0' + (Math.nv_floor(nv_countdown / 3600)):(Math.nv_floor(nv_countdown / 3600));nv_result.nv_minutes = (Math.nv_floor(nv_countdown / 60) % 60) < 10 ? '0' + (Math.nv_floor(nv_countdown / 60) % 60):(Math.nv_floor(nv_countdown / 60) % 60);nv_result.nv_seconds = (nv_countdown % 60) < 10 ? '0' + (nv_countdown % 60):(nv_countdown % 60)} else {nv_result.nv_hours = '00';nv_result.nv_minutes = '00';nv_result.nv_seconds = '00'};return([nv_result.nv_hours,nv_result.nv_minutes,nv_result.nv_seconds].nv_join(':'))});nv_module.nv_exports = ({nv_formatGrade:nv_formatGrade,nv_poolFreeSupport:nv_poolFreeSupport,nv_poolCanFree:nv_poolCanFree,nv_showGuide:nv_showGuide,nv_poolRealFree:nv_poolRealFree,nv_buttonName:nv_buttonName,nv_formatterTimer:nv_formatterTimer,nv_assistPoolDisabled:nv_assistPoolDisabled,});return nv_module.nv_exports;}

f_['./pages/marketing/lucky-coming/components/lottery/index.wxml']={};
f_['./pages/marketing/lucky-coming/components/lottery/index.wxml']['tools'] =f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] || nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
f_['./pages/marketing/lucky-coming/components/lottery/index.wxml']['tools']();

f_['./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml']={};
f_['./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml']['tools'] =f_['./pages/marketing/lucky-coming/components/lottery/common.wxs'] || nv_require("p_./pages/marketing/lucky-coming/components/lottery/common.wxs");
f_['./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml']['tools']();

f_['./pages/marketing/lucky-coming/pages/list/index.wxml']={};
f_['./pages/marketing/lucky-coming/pages/list/index.wxml']['tool'] =f_['./pages/marketing/lucky-coming/pages/list/index.wxs'] || nv_require("p_./pages/marketing/lucky-coming/pages/list/index.wxs");
f_['./pages/marketing/lucky-coming/pages/list/index.wxml']['tool']();

f_['./pages/marketing/lucky-coming/pages/list/index.wxs'] = nv_require("p_./pages/marketing/lucky-coming/pages/list/index.wxs");
function np_1(){var nv_module={nv_exports:{}};var nv_ONE_HOUR = 3600000;var nv_ONE_DAY = 86400000;function nv_relativeTime(nv_timeStr){var nv_nowTime = nv_getDate().nv_getTime();var nv_sourceTime = nv_getDate(nv_timeStr - 0).nv_getTime();var nv_result = '';var nv_diffTime = nv_nowTime - nv_sourceTime;if (nv_isNaN(nv_sourceTime) || nv_diffTime < 0){return('')};if (nv_diffTime < nv_ONE_HOUR){nv_result = '刚刚'} else if (nv_diffTime < nv_ONE_DAY){var nv_hours = (nv_diffTime - nv_diffTime % nv_ONE_HOUR) / nv_ONE_HOUR;nv_result = nv_hours + '小时前'} else {var nv_days = (nv_diffTime - nv_diffTime % nv_ONE_DAY) / nv_ONE_DAY;nv_result = nv_days + '天前'};return(nv_result)};nv_module.nv_exports = ({nv_relativeTime:nv_relativeTime,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx73();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/lucky-coming/utils/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,n){var o={url:r,method:n.method||"GET",data:t({functionId:e,t:Date.now()},n.params,i),verifyCode:n.verifyCode||"",color:!0,channel:"http-direct"};return new Promise(function(e,n){wx.$.request(o).then(function(n){var o=n.body,r=t({},o,{code:parseInt(o.code),subCode:parseInt(o.subCode)});e(r)}).catch(function(e){n({message:e.message})})})}Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var o in n)Object.prototype.hasOwnProperty.call(n,o)&&(e[o]=n[o])}return e};exports.throttle=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1e3,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{trailing:!1},o=void 0,r=void 0,i=void 0,a=void 0,d=0;n||(n={});var l=function(){d=!1===n.leading?0:Date.now(),a=null,i=e.apply(o,r),a||(o=r=null)};return function(){var s=Date.now();d||!1!==n.leading||(d=s);var c=t-(s-d);return o=this,r=arguments,c<=0||c>t?(a&&(clearTimeout(a),a=null),d=s,i=e.apply(o,r),a||(o=r=null)):a||!1===n.trailing||(a=setTimeout(l,c)),i}},exports.formatTime=function(e,t){var n=["Y","M","D","h","m","s"],o=[],r=new Date(e),i=r.getFullYear(),d=r.getMonth()+1,l=r.getDate(),s=r.getHours(),c=r.getMinutes(),u=r.getSeconds();o.push(i,d,l,s,c,u),o=o.map(a);for(var p in o)t=t.replace(n[p],o[p]);return t};var n=getApp()||{},o=n.systemInfo||{},r="develop"===n.env?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action",i={appid:"hot_channel",loginType:"11",clientType:"wxapp",client:"ios"==o.platform?"apple":"android",clientVersion:n.version||"",build:"",osVersion:o.system||"",screen:o.screenWidth+"*"+o.screenHeight||"",networkType:n.networkType||"",d_brand:o.brand||"",d_model:o.model||"",d_name:"",lang:o.language||""},a=(exports.requestDataBySign=function(n){var o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{},i=r.method,a=void 0===i?"GET":i,d=r.verifyCode;return e(n,{method:a,verifyCode:void 0===d?"":d,params:{body:JSON.stringify(t({},o))}})},function(e){return(e=e.toString())[1]?e:"0"+e});
},{isPage:false,isComponent:false,currentFile:'pages/marketing/lucky-coming/utils/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/lucky-coming/utils/log.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.ZwReport=void 0;var e=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var a=arguments[r];for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(e[o]=a[o])}return e},r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../api/JDReport/JDReport")),a=require("../../../../api/Ptag/report_manager"),o=require("../../../../api/Ptag/Ptag_utils"),t=function(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(r[a]=e[a]);return r.default=e,r}(require("./report-const")),n={},l=r.default.init(),i={setCommonParams:function(e){n=e},exposure:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments[1],i=arguments[2];try{r.eparam=e({},n,r.eparam),console.log("子午线曝光埋点----",r,r.eid,o,i),l.exposure(e({pageId:t.PAGEID},r)),o&&a.ReportManager.addPtagExposure(o,i)}catch(e){console.warn("failed log ",e)}},pv:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=arguments[1],i=arguments[2];try{r.eparam=e({},n,r.eparam),console.log("子午线pv埋点----",r,o,i),l.pv(e({pageId:t.PAGEID},r)),a.ReportManager.setCurrentPageAndAddPv(o,i)}catch(e){console.warn("failed log ",e)}},click:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=arguments[1],i=arguments[2];try{r.eparam=e({},n,r.eparam),console.log("子午线点击埋点----",r,r.eid,a,i),l.click(e({pageId:t.PAGEID},r)),a&&o.PtagUtils.addPtag(a,i)}catch(e){console.warn("failed log ",e)}},pageUnload:function(){try{console.log("子午线页面留存时长埋点----"),l.pageUnload()}catch(e){console.warn("failed log ",e)}}};exports.ZwReport=i;
},{isPage:false,isComponent:false,currentFile:'pages/marketing/lucky-coming/utils/log.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/lucky-coming/utils/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){r.current=e}Object.defineProperty(exports,"__esModule",{value:!0}),exports.login=exports.onPageDidShowNeedInit=void 0;var o=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var n=arguments[o];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e};exports.setNeedInitFlag=e;var n=function(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(o[n]=e[n]);return o.default=e,o}(require("../../../../common/login/login")),r=exports.onPageDidShowNeedInit={current:!1};exports.login=function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise(function(t,i){try{e(!0),n.doLogin(o({isNeedOfficialPin:!0,loginColor:{biz:"orderlottery",dpin:0},navBackType:"navigateBack"},r)).then(function(e){t("ok")}).catch(function(e){console.log("登录出错",e),i(e)})}catch(e){i(e)}})};
},{isPage:false,isComponent:false,currentFile:'pages/marketing/lucky-coming/utils/login.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/marketing/lucky-coming/utils/report-const.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});exports.PTAG_PV="",exports.PTAG_CLICK="",exports.PTAG_EXPO="",exports.PAGEID="W_jdgwxcx_bocaigame",exports.SQUARE_EXPO="W_jdgwxcx_bocaigame_Expo",exports.SQUARE="W_jdgwxcx_bocaigame";
},{isPage:false,isComponent:false,currentFile:'pages/marketing/lucky-coming/utils/report-const.js'});$gwx73_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_0 || [];
function gz$gwx73_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'otherPrize'])
Z([3,'result-card other-reward'])
Z([[7],[3,'couponQuota']])
Z([[2,'>'],[[6],[[7],[3,'skuList']],[3,'length']],[1,0]])
Z([[7],[3,'showChange']])
Z([[7],[3,'display']])
Z([3,'moverMask'])
Z([a,[3,'modal '],[[2,'?:'],[[7],[3,'enter']],[1,'enter'],[1,'out']]])
Z([[2,'=='],[[7],[3,'type']],[1,'0']])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'1']],[[2,'==='],[[6],[[7],[3,'rewardInfo']],[3,'rewardType']],[1,1]]])
Z([[2,'&&'],[[2,'=='],[[7],[3,'type']],[1,'1']],[[2,'==='],[[6],[[7],[3,'rewardInfo']],[3,'rewardType']],[1,2]]])
Z([[2,'==='],[[6],[[7],[3,'rewardInfo']],[3,'rewardType']],[1,2]])
Z([[9],[[9],[[10],[[7],[3,'rewardInfo']]],[[8],'showChange',[[2,'>'],[[6],[[7],[3,'itemList']],[3,'length']],[[7],[3,'skuGroupNum']]]]],[[8],'skuList',[[7],[3,'skuGroup']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_0=true;
var x=['./pages/marketing/lucky-coming/components/assistModal/modal.wxml'];d_[x[0]]={}
d_[x[0]]["otherPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_0_1()
var b=x[0]+':otherPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/assistModal/modal.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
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
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,5,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['catch:touchmove',6,'class',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,8,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,9,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,10,e,s,gg)){cF.wxVkey=1
var hG=_v()
_(cF,hG)
if(_oz(z,11,e,s,gg)){hG.wxVkey=1
var oH=_v()
_(hG,oH)
var cI=_oz(z,13,e,s,gg)
var oJ=_gd(x[0],cI,e_,d_)
if(oJ){
var lK=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[0],54,30)
}
hG.wxXCkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/assistModal/modal.wxml'] = [$gwx73_XC_0, './pages/marketing/lucky-coming/components/assistModal/modal.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/assistModal/modal.wxml'] = $gwx73_XC_0( './pages/marketing/lucky-coming/components/assistModal/modal.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/assistModal/modal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/assistModal/modal.js";define("pages/marketing/lucky-coming/components/assistModal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(e[a]=o[a])}return e},t=require("../../../../../bases/component.js"),o=require("../../utils/log.js"),a=require("../../utils/api.js");new t.JDComponent({properties:{show:{type:Boolean,value:!1},type:{type:String,value:""},itemId:{type:String,value:""},channel:{type:String,value:""}},behaviors:[],data:{display:!1,enter:!1,rewardInfo:{},itemList:[],skuGroup:[],skuGroupIdx:0,skuGroupNum:6},observers:{show:function(e){var t=this;this.setData({display:!1,enter:!1});var a=this.properties.type,i=this.data.rewardInfo;e?("0"===a&&o.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_HelpPopupExpo"}),"1"===a&&o.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_HelpEnvelopePopupExpo",eparam:{rewardType:i.rewardType}}),this.setData({display:!0,enter:!0}),"1"==a&&1===i.rewardType&&setTimeout(function(){t.closePanel()},3e3)):this.setData({enter:!1})}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{moverMask:function(){return!1},goAssist:function(){var t=this;o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_HelpPopup"});var i=this.properties,s=i.itemId,r=i.channel;this.setData({enter:!1}),(0,a.requestDataBySign)("bocai_doAssist",{itemId:s,channel:r},{method:"POST"}).then(function(o){console.log("------------doAssist",o);var a=o.code,i=o.subCode,s=o.data;if(0===a&&0===i){var r=t.data.skuGroupNum;t.setData(e({},s,{skuGroup:(s.itemList||[]).slice(0,r)})),t.triggerEvent("setAssistModal",{showAssistModal:!0,assistType:"1"})}else wx.showToast({icon:"none",title:135===i?"助力异常，请稍后再试":"助力失败，请稍后再试",duration:3e3,complete:function(){getApp().event.emit("marketing:luckyComing:autoDialog")}})}).catch(function(e){console.log("err bocai_doAssist",e),wx.showToast({icon:"none",title:"助力失败，请稍后再试",duration:3e3,complete:function(){getApp().event.emit("marketing:luckyComing:autoDialog")}})})},closePanel:(0,a.throttle)(function(){getApp().event.emit("marketing:luckyComing:autoDialog"),"1"==this.properties.type&&o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_HelpEnvelopePopup",eparam:{rewardType:1}}),this.setData({enter:!1})}),onTransitionend:function(e){this.data.enter||this.setData({display:!1})},closeModal:function(){getApp().event.emit("marketing:luckyComing:autoDialog"),this.setData({enter:!1,display:!1})},changeSkuGroup:function(){var e=this.data,t=e.skuGroupIdx,a=e.skuGroupNum,i=e.itemList;(t+1)*a>=i.length?this.setData({skuGroup:i.slice(0,a),skuGroupIdx:0}):this.setData({skuGroup:i.slice((t+1)*a,(t+2)*a),skuGroupIdx:t+1}),o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_HelpPopupchangebutton"})},gotoGoods:(0,a.throttle)(function(e){var t=e.currentTarget.dataset.skuid;o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_HelpEnvelopeProduct",eparam:{skuid:t}}),this.setData({enter:!1,display:!1}),this.triggerEvent("setAssistModal",{showAssistModal:!1}),this.$goto("/pages/pay/index/index?sku="+t+"&num=1")}),gotoReward:(0,a.throttle)(function(e){var t=this.data.rewardInfo;o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_HelpEnvelopePopup",eparam:{rewardType:2}}),this.setData({enter:!1,display:!1}),this.triggerEvent("setAssistModal",{showAssistModal:!1}),this.$goto(t.jumpUrl)})}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/assistModal/modal.js'});require("pages/marketing/lucky-coming/components/assistModal/modal.js");$gwx73_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_1 || [];
function gz$gwx73_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_1=true;
var x=['./pages/marketing/lucky-coming/components/assistWarnModal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_1_1()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/assistWarnModal/modal.wxml'] = [$gwx73_XC_1, './pages/marketing/lucky-coming/components/assistWarnModal/modal.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/assistWarnModal/modal.wxml'] = $gwx73_XC_1( './pages/marketing/lucky-coming/components/assistWarnModal/modal.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/assistWarnModal/modal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/assistWarnModal/modal.js";define("pages/marketing/lucky-coming/components/assistWarnModal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../bases/component.js"),e=require("../../utils/api.js"),i=require("../../utils/log.js");new t.JDComponent({properties:{assistInfo:{type:Object,value:{}},show:{type:Boolean,value:!1}},behaviors:[],data:{display:!1,enter:!1},observers:{show:function(t){t?this.setData({display:!0,enter:!0}):this.setData({enter:!1})}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{closePanel:(0,e.throttle)(function(){this.setData({enter:!1})}),gotoOther:(0,e.throttle)(function(){i.ZwReport.click({eid:"W_jdgwxcx_bocaigame_goToOtherShop"}),this.$goto("/pages/marketing/glb/glb/index?id=822&channel=fruit")}),onClick:(0,e.throttle)(function(){i.ZwReport.click({eid:"W_jdgwxcx_bocaigame_Participate"}),this.closePanel()}),onTransitionend:function(t){this.data.enter||(this.setData({display:!1}),this.triggerEvent("closed"))}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/assistWarnModal/modal.js'});require("pages/marketing/lucky-coming/components/assistWarnModal/modal.js");$gwx73_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_2 || [];
function gz$gwx73_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([3,'onTransitionend'])
Z([3,'modal-container'])
Z([[2,'?:'],[[7],[3,'isShowEmptyError']],[1,'height: 511rpx'],[1,'height: 588rpx']])
Z([3,'height: calc(100vh - 118rpx);'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowEmpty']]],[[2,'!'],[[7],[3,'isShowEmptyError']]]])
Z([[2,'&&'],[[7],[3,'isShowEmpty']],[[2,'!'],[[7],[3,'isShowEmptyError']]]])
Z([[7],[3,'isShowEmptyError']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'completionFlag']]],[[7],[3,'needNum']]],[[7],[3,'rewardNum']]])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_2=true;
var x=['./pages/marketing/lucky-coming/components/helperModal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_2_1()
var bO=_v()
_(r,bO)
if(_oz(z,0,e,s,gg)){bO.wxVkey=1
var oP=_mz(z,'view',['bindanimationend',1,'class',1,'style',2],[],e,s,gg)
var oR=_mz(z,'scroll-view',['scrollY',-1,'style',4],[],e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,5,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(oR,cT)
if(_oz(z,6,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(oR,hU)
if(_oz(z,7,e,s,gg)){hU.wxVkey=1
}
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
_(oP,oR)
var xQ=_v()
_(oP,xQ)
if(_oz(z,8,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
_(bO,oP)
}
bO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/helperModal/modal.wxml'] = [$gwx73_XC_2, './pages/marketing/lucky-coming/components/helperModal/modal.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/helperModal/modal.wxml'] = $gwx73_XC_2( './pages/marketing/lucky-coming/components/helperModal/modal.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/helperModal/modal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/helperModal/modal.js";define("pages/marketing/lucky-coming/components/helperModal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../bases/component.js"),e=require("../../utils/log.js"),s=require("../../utils/api.js");new t.JDComponent({properties:{show:{type:Boolean,value:!1},channel:{type:String,value:""},assistInfo:{type:Object,default:{}}},behaviors:[],data:{display:!1,enter:!1,helperList:[],completionFlag:!0,needNum:"",rewardNum:"",isShowEmpty:!1,isShowEmptyError:!1,defaultHeadPic:"https://img14.360buyimg.com/imagetools/jfs/t1/131770/23/29859/7102/6419600dF1bae5ca3/30f31e51a62a1264.png",btnText:"邀好友助力"},observers:{show:function(t){t?(this.setData({display:!0,enter:!0}),this.getHelperList()):this.setData({enter:!1})}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{getHelperList:function(){var t=this,a=this.properties.assistInfo.assistId;(0,s.requestDataBySign)("bocai_queryAssistList",{channel:this.data.channel,assistTaskId:a}).then(function(a){console.log("bocai_queryAssistList :",a);var i=[],o=!1,n="",r="",l=!1,d=!1;if(0===a.code&&0===a.subCode){if(a.data){if(null!=a.data.assistList)for(var c=0;c<a.data.assistList.length;c++)a.data.assistList[c].assistTime=null!=a.data.assistList[c].assistTime?(0,s.formatTime)(parseInt(a.data.assistList[c].assistTime),"Y-M-D h:m:s"):"";i=a.data.assistList||[],o=a.data.completionFlag,n=a.data.needNum,r=a.data.rewardNum,l=null==a.data.assistList}}else a.message,a.subCode,d=!0,l=!1;t.setData({helperList:i,completionFlag:o,needNum:n,rewardNum:r,isShowEmpty:l,isShowEmptyError:d}),e.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_HelpRecordPopupExpo",eparam:{pageType:l?2:1}})}).catch(function(t){console.log("bocaiGameWinRecord: error",t&&t.message)})},closePanel:(0,s.throttle)(function(){this.setData({enter:!1})}),onClick:(0,s.throttle)(function(){this.closePanel()}),onTransitionend:function(t){this.data.enter||(this.setData({display:!1}),this.triggerEvent("closed"))}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/helperModal/modal.js'});require("pages/marketing/lucky-coming/components/helperModal/modal.js");$gwx73_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_3 || [];
function gz$gwx73_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_3=true;
var x=['./pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_3_1()
var cW=_v()
_(r,cW)
if(_oz(z,0,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml'] = [$gwx73_XC_3, './pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml'] = $gwx73_XC_3( './pages/marketing/lucky-coming/components/lottery/auto-dialog/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/lottery/auto-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/lottery/auto-dialog/index.js";define("pages/marketing/lucky-coming/components/lottery/auto-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../bases/component.js");require("../../../utils/api.js"),require("../../../utils/log.js");new e.JDComponent({properties:{show:{type:Boolean,value:!1},remainFreeTime:{type:String,value:""}},data:{scendTime:2,timerCountDown:null},observers:{show:function(e){console.log("-----bool: ",this,e),e?this.startTimer():this.clearTimer()}},lifetimes:{attached:function(){},detached:function(){this.clearTimer()}},methods:{preventMove:function(){return!1},startTimer:function(){var e=this;this.timerCountDown&&clearInterval(this.timerCountDown),this.timerCountDown=setInterval(function(){var t=e.data.scendTime-1;console.log("-------log: ",t,e.data.scendTime),e.setData({scendTime:t}),t<0&&(e.closeModal(),e.clearTimer())},1e3)},clearTimer:function(){var e=this;this.timerCountDown&&clearInterval(this.timerCountDown),setTimeout(function(){e.setData({scendTime:2})},1e3)},clickBtn:function(){this.clearTimer(),this.closeModal()},closeModal:function(){this.triggerEvent("closed")}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/lottery/auto-dialog/index.js'});require("pages/marketing/lucky-coming/components/lottery/auto-dialog/index.js");$gwx73_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_4 || [];
function gz$gwx73_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuPrize'])
Z([3,'cashPrize'])
Z([3,'couponPrize'])
Z([3,'pool-floor'])
Z([3,'pool-nav'])
Z([3,'poolNavBar'])
Z([[6],[[7],[3,'nav']],[3,'prev']])
Z([[6],[[7],[3,'nav']],[3,'next']])
Z([3,'reward-area'])
Z([3,'bg-center'])
Z([a,[3,'height: calc('],[[2,'?:'],[[7],[3,'poolHeight']],[[6],[[7],[3,'poolHeight']],[[6],[[7],[3,'currentPool']],[3,'poolId']]],[1,0]],[3,'px - 86rpx);']])
Z(z[6])
Z(z[7])
Z([3,'changeCurrent'])
Z([a,[3,'reward-pool-item '],[[2,'&&'],[[7],[3,'startLotteryStatus']],[1,'mask-show']]])
Z([[7],[3,'currentIndex']])
Z([a,[3,'height: '],z[10][2],[3,'px;']])
Z([3,'poolIdx'])
Z([3,'pool'])
Z([[7],[3,'drawArea']])
Z([3,'poolId'])
Z([3,'rewardIdx'])
Z([[6],[[7],[3,'pool']],[3,'productInfo']])
Z([3,'rewardGrade'])
Z([3,'rewardJump'])
Z([3,'reward-item-content'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'pool']],[3,'poolId']])
Z([[6],[[7],[3,'item']],[3,'rewardTag']])
Z([[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'discount']],[1,0]])
Z([[2,'=='],[[7],[3,'rewardIdx']],[1,0]])
Z([[2,'<'],[[7],[3,'rewardIdx']],[1,2]])
Z([3,'pool-bottom-area'])
Z([[2,'=='],[[6],[[7],[3,'currentPool']],[3,'poolType']],[1,4]])
Z([[2,'=='],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,2]])
Z([[2,'>='],[[7],[3,'runningCountdown']],[1,0]])
Z([3,'assist-white-block'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,3]],[[6],[[7],[3,'currentPool']],[3,'isUsable']]])
Z([[2,'||'],[[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,3]],[[6],[[7],[3,'currentPool']],[3,'isUsable']]],[[2,'=='],[[6],[[6],[[7],[3,'currentPool']],[3,'assistInfo']],[3,'assistStatus']],[1,4]]])
Z([3,'selectTimes'])
Z([3,'start-lottery-btn'])
Z([[2,'&&'],[[7],[3,'currentPool']],[[2,'!'],[[6],[[7],[3,'currentPool']],[3,'isUsable']]]])
Z(z[41])
Z([[12],[[6],[[7],[3,'tools']],[3,'poolRealFree']],[[5],[[7],[3,'currentPool']]]])
Z([[12],[[6],[[7],[3,'tools']],[3,'poolCanFree']],[[5],[[7],[3,'currentPool']]]])
Z([[2,'!='],[[6],[[7],[3,'currentPool']],[3,'payMoney']],[1,0.01]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'currentPool']],[[6],[[7],[3,'currentPool']],[3,'freeDrawInfo']]],[[2,'>'],[[6],[[6],[[7],[3,'currentPool']],[3,'freeDrawInfo']],[3,'remainCostTime']],[1,0]]])
Z([3,'closeResult'])
Z(z[47])
Z([3,'showResultError'])
Z([[7],[3,'channel']])
Z([[7],[3,'crossAnimPartOneUrl']])
Z([[7],[3,'crossAnimPartTwoUrl']])
Z([[7],[3,'payOrderId']])
Z([[7],[3,'payPoolId']])
Z([[7],[3,'startLotteryStatus']])
Z([3,'closeErrorTips'])
Z([[2,'||'],[[7],[3,'btnText']],[1,'确定']])
Z([[2,'!'],[[2,'!'],[[7],[3,'errorTips']]]])
Z([[7],[3,'errorTips']])
Z([[6],[[7],[3,'currentPool']],[3,'assistInfo']])
Z([3,'closeAssistWarnTips'])
Z([[2,'!'],[[2,'!'],[[7],[3,'showAssistWarning']]]])
Z([[7],[3,'rewardDetail']])
Z([[2,'!'],[[2,'!'],[[7],[3,'rewardDetail']]]])
Z([3,'bind-layer'])
Z(z[60])
Z([3,'closeHelperRecord'])
Z(z[50])
Z([[7],[3,'showHelperRecord']])
Z([3,'closeAutoDialog'])
Z([[7],[3,'remainFreeTime']])
Z([[7],[3,'autoDialogShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_4=true;
var x=['./pages/marketing/lucky-coming/components/lottery/index.wxml'];d_[x[0]]={}
d_[x[0]]["skuPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_4_1()
var b=x[0]+':skuPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/index.wxml"],"",1)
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
d_[x[0]]["cashPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_4_1()
var b=x[0]+':cashPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/index.wxml"],"",1)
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
d_[x[0]]["couponPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_4_1()
var b=x[0]+':couponPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/index.wxml"],"",1)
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
var z=gz$gwx73_XC_4_1()
var lY=_n('view')
_rz(z,lY,'class',3,e,s,gg)
var aZ=_mz(z,'view',['class',4,'id',1],[],e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,6,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,7,e,s,gg)){e2.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
_(lY,aZ)
var b3=_n('view')
_rz(z,b3,'class',8,e,s,gg)
var o4=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,11,e,s,gg)){x5.wxVkey=1
}
var o6=_v()
_(o4,o6)
if(_oz(z,12,e,s,gg)){o6.wxVkey=1
}
x5.wxXCkey=1
o6.wxXCkey=1
_(b3,o4)
var f7=_mz(z,'swiper',['circular',-1,'bindchange',13,'class',1,'current',2,'style',3],[],e,s,gg)
var c8=_v()
_(f7,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_v()
_(oBB,aDB)
var tEB=function(bGB,eFB,oHB,gg){
var oJB=_mz(z,'view',['catchtap',24,'class',1,'data-item',2,'data-pool-id',3],[],bGB,eFB,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,28,bGB,eFB,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(oJB,cLB)
if(_oz(z,29,bGB,eFB,gg)){cLB.wxVkey=1
}
var hMB=_v()
_(oJB,hMB)
if(_oz(z,30,bGB,eFB,gg)){hMB.wxVkey=1
}
var oNB=_v()
_(oJB,oNB)
if(_oz(z,31,bGB,eFB,gg)){oNB.wxVkey=1
}
fKB.wxXCkey=1
cLB.wxXCkey=1
hMB.wxXCkey=1
oNB.wxXCkey=1
_(oHB,oJB)
return oHB
}
aDB.wxXCkey=2
_2z(z,22,tEB,cAB,o0,gg,aDB,'item','rewardIdx','rewardGrade')
return oBB
}
c8.wxXCkey=2
_2z(z,19,h9,e,s,gg,c8,'pool','poolIdx','poolId')
_(b3,f7)
_(lY,b3)
var cOB=_n('view')
_rz(z,cOB,'class',32,e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,33,e,s,gg)){oPB.wxVkey=1
var lQB=_v()
_(oPB,lQB)
if(_oz(z,34,e,s,gg)){lQB.wxVkey=1
var aRB=_v()
_(lQB,aRB)
if(_oz(z,35,e,s,gg)){aRB.wxVkey=1
}
aRB.wxXCkey=1
}
else{lQB.wxVkey=2
var tSB=_n('view')
_rz(z,tSB,'class',36,e,s,gg)
var eTB=_v()
_(tSB,eTB)
if(_oz(z,37,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(tSB,bUB)
if(_oz(z,38,e,s,gg)){bUB.wxVkey=1
}
eTB.wxXCkey=1
bUB.wxXCkey=1
_(lQB,tSB)
}
lQB.wxXCkey=1
}
else{oPB.wxVkey=2
var xWB=_mz(z,'button',['catchtap',39,'class',1,'disabled',2],[],e,s,gg)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,42,e,s,gg)){oXB.wxVkey=1
}
else if(_oz(z,43,e,s,gg)){oXB.wxVkey=2
}
else if(_oz(z,44,e,s,gg)){oXB.wxVkey=3
var fYB=_v()
_(oXB,fYB)
if(_oz(z,45,e,s,gg)){fYB.wxVkey=1
}
fYB.wxXCkey=1
}
else{oXB.wxVkey=4
}
oXB.wxXCkey=1
_(oPB,xWB)
var oVB=_v()
_(oPB,oVB)
if(_oz(z,46,e,s,gg)){oVB.wxVkey=1
}
oVB.wxXCkey=1
}
var cZB=_n('slot')
_(cOB,cZB)
oPB.wxXCkey=1
_(lY,cOB)
_(r,lY)
var h1B=_mz(z,'lottery-result-dialog',['bindclose',47,'bindcontinue',1,'binderror',2,'channel',3,'crossAnimPartOneUrl',4,'crossAnimPartTwoUrl',5,'orderId',6,'poolId',7,'startLottery',8],[],e,s,gg)
_(r,h1B)
var o2B=_mz(z,'modal',['bindconfirm',56,'btnText',1,'show',2,'title',3],[],e,s,gg)
_(r,o2B)
var c3B=_mz(z,'assist-warning',['assistInfo',60,'bindclosed',1,'show',2],[],e,s,gg)
_(r,c3B)
var o4B=_mz(z,'reward-detail',['item',63,'show',1],[],e,s,gg)
_(r,o4B)
var l5B=_n('login-bind-layer')
_rz(z,l5B,'id',65,e,s,gg)
_(r,l5B)
var a6B=_mz(z,'helper-modal',['assistInfo',66,'bindclosed',1,'channel',2,'show',3],[],e,s,gg)
_(r,a6B)
var t7B=_mz(z,'auto-dialog',['bind:closed',70,'remainFreeTime',1,'show',2],[],e,s,gg)
_(r,t7B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lottery/index.wxml'] = [$gwx73_XC_4, './pages/marketing/lucky-coming/components/lottery/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lottery/index.wxml'] = $gwx73_XC_4( './pages/marketing/lucky-coming/components/lottery/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/lottery/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/lottery/index.js";define("pages/marketing/lucky-coming/components/lottery/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}function t(e,t,o){return t in e?Object.defineProperty(e,t,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[t]=o,e}function o(){return new Promise(function(e){u.get("lucky-coming-show-assist-complete",0).then(function(t){if(t>0){var o=new Date(t),a=new Date;e(o.getMonth()!==a.getMonth()||o.getDate()!==a.getDate())}else e(!0)})})}function a(){u.set("lucky-coming-show-assist-complete",Date.now(),{expire:"1d"})}var r=function(){function e(e,t){var o=[],a=!0,r=!1,i=void 0;try{for(var s,n=e[Symbol.iterator]();!(a=(s=n.next()).done)&&(o.push(s.value),!t||o.length!==t);a=!0);}catch(e){r=!0,i=e}finally{try{!a&&n.return&&n.return()}finally{if(r)throw i}}return o}return function(t,o){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,o);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),i=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var a in o)Object.prototype.hasOwnProperty.call(o,a)&&(e[a]=o[a])}return e},s=require("../../../../../bases/component.js"),n=e(require("../../../../../models/pay/wechat_pay")),l=require("../../utils/api.js"),c=require("../../utils/log.js"),d=require("../../utils/login.js"),u=e(require("../../../../../common/localStorage")),p=null;new s.JDComponent({properties:{channel:{type:String,value:""},isNewUser:{type:Boolean,value:!1},isLogin:{type:Boolean,value:!1},showNewUserGuide:{type:Boolean,value:!1},initDrawArea:{type:Object,default:[]}},observers:{currentIndex:function(e){this.setCurrentPool()},initDrawArea:function(e){console.log("observers initDrawArea: ",e&&e.length,this.data.currentIndex),e&&e.length&&null==this.data.currentIndex?this.initData():this.syncDrawData()}},data:{currentIndex:null,currentPool:null,openTimesSelect:!1,nav:{prev:void 0,next:void 0},poolHeight:{},payOrderId:"",payPoolId:"",poolExposure:[],floorExposure:!1,showAssistWarning:!1,showHelperRecord:!1,showAssistComplete:!1,autoDialogShow:!1,autoDialogShowCount:!1,remainFreeTime:0,runningCountdown:0,crossAnimPartOneUrl:"https://img10.360buyimg.com/imagetools/jfs/t1/131497/14/33560/1358362/63982569Ee5161b25/3c34e5349582cd0d.png",crossAnimPartTwoUrl:"https://img13.360buyimg.com/imagetools/jfs/t1/140401/17/31495/517691/638dd76dE554a0962/57a1d1413ab763ac.png"},lifetimes:{attached:function(){var e=this;getApp().event.on("marketing:luckyComing:autoDialog",function(){console.log("-------show: ");var t=e.data,o=t.drawArea[t.currentIndex]||{};3===o.poolType&&o.isUsable&&o.freeDrawInfo.remainFreeTime>0&&!e.data.autoDialogShowCount&&(console.log("-------show2: "),c.ZwReport.click({eid:"W_jdgwxcx_bocaigame_autoDialogPopup"}),e.setData({autoDialogShow:!0,remainFreeTime:o.freeDrawInfo.remainFreeTime,autoDialogShowCount:!0}))})},ready:function(){},detached:function(){getApp().event.off("marketing:luckyComing:autoDialog")}},methods:{initData:function(){var e=this;console.log("initData initDrawArea"),this.syncDrawData(),this.setData({currentIndex:0}),this.data.floorExposure||wx.nextTick(function(){e.exposure()})},syncDrawData:function(){var e=this,t=this.data.initDrawArea,o=Date.now(),a=(t||[]).map(function(t){if(4==t.poolType){var a=t.assistInfo,r=void 0===a?{}:a;switch(r.assistStatus){case 1:r.canShare=t.progressSpeed>r.warningValue;break;case 2:r.canShare=!0,r.endTime=r.leftAssistTime?o+1e3*r.leftAssistTime:null,r.visualList=new Array(r.needNum).fill("").map(function(e,t){return{id:t,active:t<r.assistNum}}),r.processWidth=Math.min(Math.round(r.assistNum/r.needNum*100),100);break;case 3:e.openAssistComplete(),r.endTime=r.leftFreeDrawTime?o+1e3*r.leftFreeDrawTime:null}}return t}).filter(Boolean);console.log("syncDrawData",a),this.setData({drawArea:a},function(){e.setCurrentPool()})},exposure:function(){var e=this.properties,t=e.isLogin,o=e.isNewUser,a=e.showNewUserGuide,r=this.data.currentPool,i=r&&r.freeDrawInfo&&r.freeDrawInfo.isFreeDrawTask,s=void 0;a&&!t?s=1:a&&i&&o?s=2:i&&r.freeDrawInfo.remainFreeTime>0&&(s=3),c.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_homeExpo",eparam:{contentType:s,num:i?r.freeDrawInfo.remainFreeTime:-1,type:r.poolId,gameLevel:r&&r.freeDrawInfo?r.freeDrawInfo.remainCostTime:void 0,taskSort:4==r.poolType?r.assistInfo.assistStatus:void 0,lotterySort:r.isUsable?1:0}}),this.setData({floorExposure:!0})},setCurrentPool:function(){var e=this,o=this.properties,a=o.isLogin,r=o.isNewUser,s=this.data,n=s.currentIndex,l=s.drawArea,d=s.poolHeight,u=s.poolExposure,p=s.showNewUserGuide,h=l[n]||{},w=0==n?l.length-1:n-1,f=n+1==l.length?0:n+1;if(!d[h.poolId]){var m=this.createSelectorQuery();m.select("#pool-"+h.poolId).boundingClientRect(),m.exec(function(o){e.setData({poolHeight:i({},d,t({},h.poolId,o[0].height))})})}if(this.setData({currentPool:h,nav:l.length>1?{prev:{name:l[w].poolName,idx:w},next:{name:l[f].poolName,idx:f}}:{}}),this.checkPoolCountdown(h),-1==u.indexOf(h.poolId)){var g=h&&h.freeDrawInfo&&h.freeDrawInfo.isFreeDrawTask,D=void 0;p&&!a?D=1:p&&g&&r?D=2:g&&h.freeDrawInfo.remainFreeTime>0&&(D=3),c.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_goodsExpo",eparam:{contentType:D,num:g?h.freeDrawInfo.remainFreeTime:-1,type:h.poolId,gameLevel:h&&h.freeDrawInfo?h.freeDrawInfo.remainCostTime:void 0,taskSort:4==h.poolType?h.assistInfo.assistStatus:void 0,lotterySort:h.isUsable?1:0}}),4==h.poolType&&h.assistInfo&&2==h.assistInfo.assistStatus&&c.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_TaskExpo",eparam:{taskLevel:h.assistInfo.assistNum,taskCount:h.assistInfo.needNum}}),u.push(h.poolId)}},navClick:function(e){var t=e.currentTarget.dataset,o=t.idx,a=t.eid,r=void 0===a?"W_jdgwxcx_bocaigame_pricepool":a,i=this.data.drawArea[o];c.ZwReport.click({eid:r,eparam:{type:i.poolId}}),this.setData({currentIndex:o})},changeCurrent:function(e){var t=e.detail.current;this.setData({currentIndex:t}),getApp().event.emit("marketing:luckyComing:autoDialog")},assistHandle:(0,l.throttle)(function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],o=this.properties.isLogin,a=this.data.currentPool,r=a.assistInfo,i=void 0===r?{}:r;if(c.ZwReport.click({eid:"W_jdgwxcx_bocaigame_InviteLotteryButton",eparam:{type:a.poolId,buttonState:i.assistStatus}}),o){switch(i.assistStatus){case 1:this.setData({showAssistWarning:!i.canShare}),i.canShare||c.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_LimitExpo"});break;case 3:this.timesSelected({detail:{type:3}});break;case 4:var s=this.data,n=s.channel,l=s.enter;this.$goto("/pages/marketing/lucky-coming/pages/records/index",{channel:n,enter:l},"navigateTo")}console.log("assist click retryFlag: ",t)}else(0,d.login)().then(function(){e.triggerEvent("pagedatareload",void 0,{bubbles:!0,composed:!0}),!0!==t&&setTimeout(function(){e.assistHandle(!0)})})}),selectTimes:(0,l.throttle)(function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0],o=this.properties,a=o.isLogin,r=o.isNewUser,i=this.data.currentPool,s=void 0;if(s=a?r?2:i&&i.freeDrawInfo&&i.freeDrawInfo.isFreeDrawTask&&i.freeDrawInfo.remainFreeTime>0?3:i&&0==i.progressSpeed?4:5:1,c.ZwReport.click({eid:"W_jdgwxcx_bocaigame_lotterybutton",eparam:{buttonSort:s,type:i.poolId}}),a){var n=i&&i.freeDrawInfo&&i.freeDrawInfo.isFreeDrawTask&&i.freeDrawInfo.remainFreeTime>0,l=i&&i.freeDrawInfo&&i.freeDrawInfo.freeDraw;this.timesSelected({detail:{type:l?2:n?1:0}})}else(0,d.login)().then(function(){e.triggerEvent("pagedatareload",void 0,{bubbles:!0,composed:!0}),!0!==t&&setTimeout(function(){e.selectTimes(!0)})})}),startLottery:function(e,t){this.data.channel;this.setData({startLotteryStatus:!0,openTimesSelect:!1,payOrderId:e,payPoolId:t})},showResultError:function(e){var t=e.detail.message;this.setData({errorTips:t,startLotteryStatus:!1}),this.updateCrossAnim(),this.triggerEvent("pagedatareload",void 0,{composed:!0,bubbles:!0})},timesSelected:function(e){var t=this;wx.showLoading();var o=e.detail.type,a=this.data,r=a.currentPool,i=a.channel;(0,l.requestDataBySign)("bocai_order_submit",{channel:i,type:o,poolId:r.poolId}).then(function(e){var o=e.data,a=e.code,i=e.subCode;e.message;0===a&&0===i?o.skipPay?(wx.hideLoading(),t.startLottery(o.orderId,r.poolId)):n.requestPay({appId:"applet_UXLsGObA",dealId:o.orderId,callback:function(e){e?(console.log("支付失败",e),wx.hideLoading(),wx.showToast({title:e.errMsg?e.errMsg.indexOf("cancel")>-1?"支付取消":"支付失败":e.msg||"支付失败",icon:"none"})):(console.log("支付成功",o.orderId),t.startLottery(o.orderId,r.poolId))}}):109===i?(wx.hideLoading(),t.setData({errorTips:"来晚了，该奖池已抽完\n去看看其他奖池吧"})):112===i?(wx.hideLoading(),t.setData({errorTips:"已达今日抽奖上限\n明天再来吧~"})):[119,120,121,122].indexOf(i)>=0?(wx.hideLoading(),t.setData({errorTips:"你已经享受过新用户福利啦\n去看看别的奖池吧~"})):123===i?(wx.hideLoading(),t.setData({errorTips:"未绑定手机\n需要绑定手机号才能参与活动哦",btnText:"立即绑定",errorType:"noLogin"})):124===i?(wx.hideLoading(),t.setData({errorTips:"你已经参与过啦\n同个手机号下只能有1个账号参与哦",btnText:"我知道了"})):(wx.hideLoading(),t.setData({errorTips:"活动太火爆啦~\n去逛逛其他好货吧"}))})},closePanel:function(){this.setData({openTimesSelect:!1})},closeResult:function(){this.updateCrossAnim(),this.setData({startLotteryStatus:!1})},closeErrorTips:function(){var e=this.data,t=e.channel,o=e.enter;if(this.setData({errorTips:""}),"noLogin"==this.data.errorType){this.setData({errorType:""});var a="https://sec.m.jd.com/todo/bindMobile?s=1&returnURL="+encodeURIComponent("/pages/marketing/lucky-coming/index?enter="+o+"&channel="+t);console.log("-----------login",a),this.$goto(a)}},closeAssistWarnTips:function(){this.setData({showAssistWarning:!1})},rewardJump:function(e){var t=e.currentTarget.dataset,o=t.item,a=t.poolId;c.ZwReport.click({eid:"W_jdgwxcx_bocaigame_goods",eparam:{awardName:o.rewardName,awardClass:o.rewardGrade,type:a,skuid:o.rewardSkuId,awardType:o.rewardType}}),!o||1!=o.rewardType&&3!=o.rewardType?(console.log(o),this.setData({rewardDetail:o})):o.rewardJumpSwitch&&this.$gotoItem({sku:o.rewardSkuId})},updateCrossAnim:function(){if("ios"!==wx.getSystemInfoSync().platform){var e=this.data,t=e.crossAnimPartOneUrl,o=e.crossAnimPartTwoUrl,a=t.split("?"),i=r(a,1)[0],s=o.split("?"),n=r(s,1)[0],l=Date.now();this.setData({crossAnimPartOneUrl:i+"?stamp="+l,crossAnimPartTwoUrl:n+"?stamp="+l})}},checkPoolCountdown:function(e){console.log("------------show count: ",e,this.properties),4!=e.poolType||2!=e.assistInfo.assistStatus&&3!=e.assistInfo.assistStatus?this.stopCountdown():this.startCountdown(e.assistInfo.endTime)},startCountdown:function(e){var t=this;p&&clearTimeout(p);var o=Math.round((e-Date.now())/1e3);this.setData({runningCountdown:o}),o>0&&(p=setTimeout(function(){p=null,t.startCountdown(e)},1e3))},stopCountdown:function(){p&&(clearTimeout(p),p=null)},openHelperRecord:function(){this.setData({showHelperRecord:!0}),c.ZwReport.click({eid:"W_jdgwxcx_bocaigame_HelpRecord"})},closeHelperRecord:function(){this.setData({showHelperRecord:!1})},openAssistComplete:function(){var e=this;o().then(function(t){t&&(c.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_FeedbackPopupExpo"}),a(),setTimeout(function(){e.setData({showAssistComplete:!0})},500),setTimeout(function(){e.setData({showAssistComplete:!1})},3500))})},closeAutoDialog:function(){this.setData({autoDialogShow:!1}),this.selectTimes(),wx.pageScrollTo({scrollTop:300})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/lottery/index.js'});require("pages/marketing/lucky-coming/components/lottery/index.js");$gwx73_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_5 || [];
function gz$gwx73_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'skuPrize'])
Z([[7],[3,'showShare']])
Z([[7],[3,'showChange']])
Z([3,'couponPrize'])
Z([3,'result-coupon'])
Z([[6],[[7],[3,'extraInfo']],[3,'quota']])
Z([[2,'&&'],[[7],[3,'extraInfo']],[[6],[[7],[3,'extraInfo']],[3,'rewardLimitStr']]])
Z([3,'otherPrize'])
Z([[2,'>'],[[6],[[7],[3,'skuList']],[3,'length']],[1,0]])
Z(z[2])
Z([[7],[3,'startLottery']])
Z([3,'lottery-mask'])
Z([a,[3,'background-image: url('],[[2,'?:'],[[2,'||'],[[2,'=='],[[7],[3,'crossAnimStatus']],[1,1]],[[2,'=='],[[7],[3,'crossAnimStatus']],[1,2]]],[[7],[3,'crossAnimPartOneUrl']],[[7],[3,'crossAnimPartTwoUrl']]],[3,')']])
Z([3,'reward-result'])
Z([[2,'||'],[[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardType']],[1,1]],[[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardType']],[1,3]]])
Z([[9],[[9],[[9],[[9],[[10],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]]],[[8],'shareSwitch',[[7],[3,'shareSwitch']]]],[[8],'showShare',[[2,'>'],[[6],[[7],[3,'shareTextGroup']],[3,'length']],[1,0]]]],[[8],'showChange',[[2,'>'],[[6],[[7],[3,'shareTextGroup']],[3,'length']],[1,1]]]],[[8],'shareText',[[6],[[6],[[7],[3,'shareTextGroup']],[[7],[3,'shareTextIdx']]],[3,'textContent']]]])
Z(z[0])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardType']],[1,2]])
Z([[9],[[9],[[10],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]]],[[8],'showChange',[[2,'>'],[[6],[[7],[3,'skuGroup']],[3,'length']],[1,1]]]],[[8],'skuList',[[6],[[7],[3,'skuGroup']],[[7],[3,'skuGroupIdx']]]]])
Z(z[7])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardType']],[1,4]])
Z([[10],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]]])
Z(z[3])
Z([3,'triggerContinue'])
Z([3,'result-btn'])
Z([[6],[[7],[3,'result']],[3,'isUsable']])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'result']],[3,'remainCostTime']],[1,0]],[[2,'!='],[[6],[[7],[3,'result']],[3,'poolType']],[1,4]]])
Z([[2,'=='],[[6],[[6],[[6],[[7],[3,'result']],[3,'rewardInfoList']],[1,0]],[3,'rewardGrade']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_5=true;
var x=['./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml'];d_[x[0]]={}
d_[x[0]]["skuPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_5_1()
var b=x[0]+':skuPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["couponPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_5_1()
var b=x[0]+':couponPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',4,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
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
d_[x[0]]["otherPrize"]=function(e,s,r,gg){
var z=gz$gwx73_XC_5_1()
var b=x[0]+':otherPrize'
r.wxVkey=b
gg.f=$gdc(f_["./pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,8,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,9,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_5_1()
var b9B=_v()
_(r,b9B)
if(_oz(z,10,e,s,gg)){b9B.wxVkey=1
var o0B=_mz(z,'view',['catchmove',-1,'class',11,'style',1],[],e,s,gg)
var xAC=_n('view')
_rz(z,xAC,'class',13,e,s,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,14,e,s,gg)){oBC.wxVkey=1
var cDC=_v()
_(oBC,cDC)
var hEC=_oz(z,16,e,s,gg)
var oFC=_gd(x[0],hEC,e_,d_)
if(oFC){
var cGC=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
cDC.wxXCkey=3
oFC(cGC,cGC,cDC,gg)
gg.f=cur_globalf
}
else _w(hEC,x[0],77,20)
}
else if(_oz(z,17,e,s,gg)){oBC.wxVkey=2
var oHC=_v()
_(oBC,oHC)
var lIC=_oz(z,19,e,s,gg)
var aJC=_gd(x[0],lIC,e_,d_)
if(aJC){
var tKC=_1z(z,18,e,s,gg) || {}
var cur_globalf=gg.f
oHC.wxXCkey=3
aJC(tKC,tKC,oHC,gg)
gg.f=cur_globalf
}
else _w(lIC,x[0],82,20)
}
else if(_oz(z,20,e,s,gg)){oBC.wxVkey=3
var eLC=_v()
_(oBC,eLC)
var bMC=_oz(z,22,e,s,gg)
var oNC=_gd(x[0],bMC,e_,d_)
if(oNC){
var xOC=_1z(z,21,e,s,gg) || {}
var cur_globalf=gg.f
eLC.wxXCkey=3
oNC(xOC,xOC,eLC,gg)
gg.f=cur_globalf
}
else _w(bMC,x[0],87,20)
}
var oPC=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
var fQC=_v()
_(oPC,fQC)
if(_oz(z,25,e,s,gg)){fQC.wxVkey=1
var cRC=_v()
_(fQC,cRC)
if(_oz(z,26,e,s,gg)){cRC.wxVkey=1
}
cRC.wxXCkey=1
}
else{fQC.wxVkey=2
}
fQC.wxXCkey=1
_(xAC,oPC)
var fCC=_v()
_(xAC,fCC)
if(_oz(z,27,e,s,gg)){fCC.wxVkey=1
}
oBC.wxXCkey=1
fCC.wxXCkey=1
_(o0B,xAC)
_(b9B,o0B)
}
b9B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml'] = [$gwx73_XC_5, './pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml'] = $gwx73_XC_5( './pages/marketing/lucky-coming/components/lottery/result-dialog/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/lottery/result-dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/lottery/result-dialog/index.js";define("pages/marketing/lucky-coming/components/lottery/result-dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1;t=Math.max(t,0);var r=null==e?0:e.length;if(!r||t<1)return[];for(var a=0,s=0,o=new Array(Math.ceil(r/t));a<r;)o[s++]=e.slice(a,a+=t);return o}function t(e){return!(!e.rewardInfoList||0===e.rewardInfoList.length)&&(2!=e.rewardInfoList[0].rewardType&&4!=e.rewardInfoList[0].rewardType&&!(!e.randomTexts||0===e.randomTexts.length))}var r=function(){function e(e,t){var r=[],a=!0,s=!1,o=void 0;try{for(var i,n=e[Symbol.iterator]();!(a=(i=n.next()).done)&&(r.push(i.value),!t||r.length!==t);a=!0);}catch(e){s=!0,o=e}finally{try{!a&&n.return&&n.return()}finally{if(s)throw o}}return r}return function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),a=require("../../../../../../bases/component.js"),s=require("../../../utils/api.js"),o=require("../../../utils/log.js");new a.JDComponent({properties:{startLottery:{type:Boolean,value:!1},channel:{type:String,value:""},poolId:{type:String,value:""},orderId:{type:String,value:""},crossAnimPartOneUrl:{type:String,value:""},crossAnimPartTwoUrl:{type:String,value:""}},observers:{startLottery:function(e){var t=this;e?(this.setData({crossAnimStatus:1}),setTimeout(function(){t.setData({crossAnimStatus:2}),t.getResult()},3e3)):this.setData({crossAnimDone:!1})}},data:{crossAnimStatus:0,showChange:!0,shareSwitch:!0,shareTextIdx:0,skuGroup:[],result:{}},lifetimes:{attached:function(){},detached:function(){}},methods:{exposure:function(){var e=this.data.result,t=e.rewardInfoList,r=e.remainCostTime;t[0]&&o.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_awardPopExpo",eparam:{skuid:t[0].rewardSkuId,gameLevel:r,awardType:t[0].rewardType,awardClass:t[0].rewardGrade}})},getResult:function(){var r=this,a=arguments.length>0&&void 0!==arguments[0]&&arguments[0],i=this.properties,n=i.channel,d=i.poolId,u=i.orderId;(0,s.requestDataBySign)("bocai_order_getStatus",{channel:n,poolId:d,orderId:u}).then(function(s){var i=s.data,n=s.code,d=s.subCode,u=s.message;0===n&&0===d?(r.setData({result:i,crossAnimStatus:3,shareSwitch:t(i),shareTextIdx:0,shareTextGroup:i.randomTexts||[],showChange:i.randomTexts&&i.randomTexts.length>1,skuGroupIdx:0,skuGroup:e(i.skuFeedByIds,6)}),setTimeout(function(){r.setData({crossAnimStatus:4}),r.triggerEvent("pagedatareload",void 0,{composed:!0,bubbles:!0}),r.exposure()},950)):a||113!==d&&114!==d?113===d||114===d?r.triggerEvent("error",{message:"请耐心等待奖励到账~\n若发奖失败\n会原路返回您支付的金额"}):118===d?r.triggerEvent("error",{message:"奖品发放中\n预计7-10日到账"}):115===d||117===d?r.triggerEvent("error",{message:"来晚一步，奖励都发完了\n明天早点来吧"}):119===d?r.triggerEvent("error",{message:"你已经享受过新用户福利啦\n去看看别的奖池吧~"}):(console.log(u),r.triggerEvent("error",{message:"活动太火爆了\n去看看别的吧"})):(wx.showToast({title:"请再耐心等待一会~",icon:"none",duration:3e3}),o.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_retryExpo"}),setTimeout(function(){r.getResult(!0)},3e3))})},changeShareSwitch:function(){this.setData({shareSwitch:!this.data.shareSwitch})},closeResult:(0,s.throttle)(function(){this.shareOrder(),this.triggerEvent("close")}),shareOrder:function(){var e=this.data,t=e.shareSwitch,r=e.shareTextIdx,a=e.shareTextGroup,o=this.properties,i=o.channel,n=o.poolId,d=o.orderId;if(t){var u=a[r];(0,s.requestDataBySign)("bocai_shareOrder",{channel:i,poolId:n,orderId:d,textId:u.textId})}},triggerContinue:(0,s.throttle)(function(){var e=this.data.result,t=e.rewardInfoList,a=void 0===t?[]:t,s=e.isUsable,i=r(a,1)[0],n=void 0===i?{}:i;[1,3].indexOf(n.rewardType)>=0?this.gotoTrade({skuid:n.rewardSkuId,grade:n.rewardGrade,type:n.rewardType}):4==n.rewardType?(this.$goto("/pages/search/subPackages/coupon/coupon",{batch:n.extraInfo.id}),this.closeResult()):s?(this.shareOrder(),this.triggerEvent("continue")):(this.$goto("/pages/marketing/glb/glb/index?id=822&channel=fruit"),this.closeResult()),o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_againbutton",eparam:{awardClass:n.rewardGrade,skuid:n.rewardSkuId,awardType:n.rewardType}})}),gotoTrade:(0,s.throttle)(function(e){var t=e.skuid,r=e.grade,a=e.type;o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_orderbutton",eparam:{awardClass:r,skuid:t,awardType:a}}),this.$goto("/pages/pay/index/index",{sku:t,num:1}),this.closeResult()}),randomShareText:function(){var e=this.properties.shareTextGroup,t=this.data.shareTextIdx+1;t===e.length&&(t=0),o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_changebutton"}),this.setData({shareTextIdx:t})},gotoGoods:(0,s.throttle)(function(e){var t=this.data,r=t.result,a=t.skuGroup,s=t.skuGroupIdx,i=e.currentTarget.dataset.skuid;o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_awardPop",eparam:{skuid:i,awardType:r.rewardInfoList[0].rewardType,productListId:a[s].map(function(e){return e.skuId})}}),this.$gotoItem({sku:i})}),changeSkuGroup:function(){var e=this.data,t=e.skuGroup,r=e.skuGroupIdx;this.setData({skuGroupIdx:r==t.length-1?0:r+1}),o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_changelistButton"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/lottery/result-dialog/index.js'});require("pages/marketing/lucky-coming/components/lottery/result-dialog/index.js");$gwx73_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_6 || [];
function gz$gwx73_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([3,'onTransitionend'])
Z([3,'modal-container'])
Z([3,'modal-title'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'rewardType']],[1,2]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'rewardType']],[1,4]])
Z([3,'modal-desc'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardBeginTime']]],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardEndTime']]]],[[2,'!'],[[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardLimitStr']]]])
Z(z[5])
Z([[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardBeginTime']])
Z([[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardEndTime']])
Z([[6],[[6],[[7],[3,'item']],[3,'extraInfo']],[3,'rewardLimitStr']])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_6=true;
var x=['./pages/marketing/lucky-coming/components/lottery/reward-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_6_1()
var oTC=_v()
_(r,oTC)
if(_oz(z,0,e,s,gg)){oTC.wxVkey=1
var cUC=_mz(z,'view',['bindanimationend',1,'class',1],[],e,s,gg)
var oVC=_n('view')
_rz(z,oVC,'class',3,e,s,gg)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,4,e,s,gg)){lWC.wxVkey=1
}
var aXC=_v()
_(oVC,aXC)
if(_oz(z,5,e,s,gg)){aXC.wxVkey=1
}
lWC.wxXCkey=1
aXC.wxXCkey=1
_(cUC,oVC)
var tYC=_mz(z,'view',['class',6,'hidden',1],[],e,s,gg)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,8,e,s,gg)){eZC.wxVkey=1
var o2C=_v()
_(eZC,o2C)
if(_oz(z,9,e,s,gg)){o2C.wxVkey=1
}
var x3C=_v()
_(eZC,x3C)
if(_oz(z,10,e,s,gg)){x3C.wxVkey=1
}
o2C.wxXCkey=1
x3C.wxXCkey=1
}
var b1C=_v()
_(tYC,b1C)
if(_oz(z,11,e,s,gg)){b1C.wxVkey=1
}
eZC.wxXCkey=1
b1C.wxXCkey=1
_(cUC,tYC)
_(oTC,cUC)
}
oTC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lottery/reward-detail/index.wxml'] = [$gwx73_XC_6, './pages/marketing/lucky-coming/components/lottery/reward-detail/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lottery/reward-detail/index.wxml'] = $gwx73_XC_6( './pages/marketing/lucky-coming/components/lottery/reward-detail/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/lottery/reward-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/lottery/reward-detail/index.js";define("pages/marketing/lucky-coming/components/lottery/reward-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../bases/component.js"),e=require("../../../utils/api.js");new t.JDComponent({properties:{show:{type:Boolean,value:!1},item:{type:Object,value:{},require:!0}},behaviors:[],data:{display:!1,enter:!1},observers:{show:function(t){t?this.setData({display:!0,enter:!0}):this.setData({enter:!1})}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{closePanel:(0,e.throttle)(function(){this.setData({enter:!1})}),onClick:(0,e.throttle)(function(){this.triggerEvent("confirm")}),onTransitionend:function(t){this.data.enter||(this.setData({display:!1}),this.triggerEvent("closed"))}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/lottery/reward-detail/index.js'});require("pages/marketing/lucky-coming/components/lottery/reward-detail/index.js");$gwx73_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_7 || [];
function gz$gwx73_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'open']])
Z([a,[3,'lottery-times-dialog '],[[2,'?:'],[[7],[3,'show']],[1,'showed'],[1,'']]])
Z([3,'onTransitionend'])
Z([3,'select-panel'])
Z([[7],[3,'hasFree']])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_7=true;
var x=['./pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_7_1()
var f5C=_v()
_(r,f5C)
if(_oz(z,0,e,s,gg)){f5C.wxVkey=1
var c6C=_mz(z,'view',['catchmove',-1,'class',1],[],e,s,gg)
var h7C=_mz(z,'view',['bindtransitionend',2,'class',1],[],e,s,gg)
var o8C=_v()
_(h7C,o8C)
if(_oz(z,4,e,s,gg)){o8C.wxVkey=1
}
o8C.wxXCkey=1
_(c6C,h7C)
_(f5C,c6C)
}
f5C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml'] = [$gwx73_XC_7, './pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml'] = $gwx73_XC_7( './pages/marketing/lucky-coming/components/lottery/times-panel/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/lottery/times-panel/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/lottery/times-panel/index.js";define("pages/marketing/lucky-coming/components/lottery/times-panel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../bases/component.js"),t=require("../../../utils/api.js"),o=require("../../../utils/log.js");new e.JDComponent({properties:{open:{type:Boolean,value:!1},hasFree:{type:Boolean,value:!1},poolPrice:{type:String,require:!0}},observers:{open:function(e){var t=this;e?(this.exposure(),setTimeout(function(){t.setData({show:!0})},100)):this.setData({show:!1})}},data:{show:!1},lifetimes:{attached:function(){},detached:function(){}},methods:{exposure:function(){o.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_lotteryselectExpo"})},onChange:(0,t.throttle)(function(e){var t=e.currentTarget.dataset,s=t.times,i=t.freeMark;this.setData({show:!1}),o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_lotteryselect",buttonSort:i?0:s}),this.triggerEvent("change",{times:s,freeMark:i})}),closePanel:(0,t.throttle)(function(){this.setData({show:!1})}),onTransitionend:function(e){this.data.show||this.triggerEvent("closed")}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/lottery/times-panel/index.js'});require("pages/marketing/lucky-coming/components/lottery/times-panel/index.js");$gwx73_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_8 || [];
function gz$gwx73_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'hideModule']]])
Z([3,'lottery_list'])
Z([[2,'&&'],[[7],[3,'showArea']],[[2,'>'],[[6],[[7],[3,'showArea']],[3,'length']],[1,4]]])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_8=true;
var x=['./pages/marketing/lucky-coming/components/lotteryList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_8_1()
var o0C=_v()
_(r,o0C)
if(_oz(z,0,e,s,gg)){o0C.wxVkey=1
var lAD=_n('view')
_rz(z,lAD,'class',1,e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,2,e,s,gg)){aBD.wxVkey=1
}
var tCD=_v()
_(lAD,tCD)
if(_oz(z,3,e,s,gg)){tCD.wxVkey=1
}
aBD.wxXCkey=1
tCD.wxXCkey=1
_(o0C,lAD)
}
o0C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/lotteryList/index.wxml'] = [$gwx73_XC_8, './pages/marketing/lucky-coming/components/lotteryList/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/lotteryList/index.wxml'] = $gwx73_XC_8( './pages/marketing/lucky-coming/components/lotteryList/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/lotteryList/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/lotteryList/index.js";define("pages/marketing/lucky-coming/components/lotteryList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),t=require("../../utils/log.js");new e.JDComponent({properties:{channel:{type:String,default:""},enter:{type:String,default:""},props:{type:Array,default:[],observer:function(e){e&&e.length?this.init(e):this.setData({hideModule:!0})}}},data:{showArea:[],hideModule:!1},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{init:function(e){t.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_reviewentryExpo"}),this.setData({showArea:e,hideModule:!1})},gotoList:function(e){var n=e.currentTarget.dataset.type;t.ZwReport.click({eid:"W_jdgwxcx_bocaigame_reviewentry",eparam:{buttonName:n}});var a=this.data,i=a.channel,r=a.enter;this.$goto("/pages/marketing/lucky-coming/pages/list/index",{channel:i,enter:r})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/lotteryList/index.js'});require("pages/marketing/lucky-coming/components/lotteryList/index.js");$gwx73_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_9 || [];
function gz$gwx73_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([3,'onTransitionend'])
Z([3,'modal-container'])
Z([[7],[3,'showTopTitle']])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_9=true;
var x=['./pages/marketing/lucky-coming/components/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_9_1()
var bED=_v()
_(r,bED)
if(_oz(z,0,e,s,gg)){bED.wxVkey=1
var oFD=_mz(z,'view',['bindanimationend',1,'class',1],[],e,s,gg)
var xGD=_v()
_(oFD,xGD)
if(_oz(z,3,e,s,gg)){xGD.wxVkey=1
}
xGD.wxXCkey=1
_(bED,oFD)
}
bED.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/modal/modal.wxml'] = [$gwx73_XC_9, './pages/marketing/lucky-coming/components/modal/modal.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/modal/modal.wxml'] = $gwx73_XC_9( './pages/marketing/lucky-coming/components/modal/modal.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/modal/modal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/modal/modal.js";define("pages/marketing/lucky-coming/components/modal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../bases/component.js"),e=require("../../utils/api.js");new t.JDComponent({properties:{showTopTitle:{type:Boolean,value:!1},show:{type:Boolean,value:!1},title:{type:String,value:""},btnText:{type:String,value:"确定"},icon:{type:String,value:"close"}},behaviors:[],data:{display:!1,enter:!1,showTitle:""},observers:{show:function(t){t?this.setData({display:!0,enter:!0,showTitle:this.properties.title}):this.setData({enter:!1})}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{closePanel:(0,e.throttle)(function(){this.setData({enter:!1}),getApp().event.emit("marketing:luckyComing:autoDialog")}),onClick:(0,e.throttle)(function(){this.triggerEvent("confirm")}),onTransitionend:function(t){this.data.enter||(this.setData({display:!1}),this.triggerEvent("closed"))}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/modal/modal.js'});require("pages/marketing/lucky-coming/components/modal/modal.js");$gwx73_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_10 || [];
function gz$gwx73_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_10=true;
var x=['./pages/marketing/lucky-coming/components/resourceBanner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/resourceBanner/index.wxml'] = [$gwx73_XC_10, './pages/marketing/lucky-coming/components/resourceBanner/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/resourceBanner/index.wxml'] = $gwx73_XC_10( './pages/marketing/lucky-coming/components/resourceBanner/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/resourceBanner/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/resourceBanner/index.js";define("pages/marketing/lucky-coming/components/resourceBanner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),o=require("../../utils/log.js"),t=require("../../utils/api.js");new e.JDComponent({properties:{resourceInfo:{type:Object,value:""}},data:{isShowImage:!1},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{handleClickToUrl:(0,t.throttle)(function(){var e=this.properties.resourceInfo.resourceUrl;this.$goto(e),o.ZwReport.click({eid:"W_jdgwxcx_bocaigame_Banner"})}),resourceImageLoad:function(e){o.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_BannerExpo"}),this.setData({isShowImage:!0})}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/resourceBanner/index.js'});require("pages/marketing/lucky-coming/components/resourceBanner/index.js");$gwx73_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_11 || [];
function gz$gwx73_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_11=true;
var x=['./pages/marketing/lucky-coming/components/retainModal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_11_1()
var cJD=_v()
_(r,cJD)
if(_oz(z,0,e,s,gg)){cJD.wxVkey=1
}
cJD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/retainModal/modal.wxml'] = [$gwx73_XC_11, './pages/marketing/lucky-coming/components/retainModal/modal.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/retainModal/modal.wxml'] = $gwx73_XC_11( './pages/marketing/lucky-coming/components/retainModal/modal.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/retainModal/modal";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/retainModal/modal.js";define("pages/marketing/lucky-coming/components/retainModal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),t=require("../../utils/log.js"),i=require("../../utils/api.js");new e.JDComponent({properties:{show:{type:Boolean,value:!1},bgImg:{type:String,value:""},type:{type:String,value:""}},behaviors:[],data:{display:!1,enter:!1},observers:{show:function(e){e?(t.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_staywindowExpo"}),this.setData({display:!0,enter:!0})):this.setData({enter:!1})}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{closePanel:(0,i.throttle)(function(){t.ZwReport.click({eid:"W_jdgwxcx_bocaigame_staywindow"}),this.triggerEvent("confirm"),this.setData({enter:!1}),"home"===this.data.type?this.$goto("/pages/index/index"):"back"===this.data.type&&wx.navigateBack()}),onTransitionend:function(e){this.data.enter||(this.setData({display:!1}),this.triggerEvent("closed"))}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/retainModal/modal.js'});require("pages/marketing/lucky-coming/components/retainModal/modal.js");$gwx73_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_12 || [];
function gz$gwx73_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'publicity-winner '],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'props']],[3,'luckyKing']],[[2,'&&'],[[6],[[7],[3,'props']],[3,'winUser']],[[2,'>'],[[6],[[6],[[7],[3,'props']],[3,'winUser']],[3,'length']],[1,0]]]],[1,'has-content'],[1,'']]])
Z([[6],[[7],[3,'props']],[3,'luckyKing']])
Z([[6],[[6],[[7],[3,'props']],[3,'luckyKing']],[3,'winTime']])
Z([[2,'&&'],[[6],[[7],[3,'props']],[3,'winUser']],[[2,'>'],[[6],[[6],[[7],[3,'props']],[3,'winUser']],[3,'length']],[1,0]]])
Z([3,'i'])
Z([[6],[[7],[3,'props']],[3,'winUser']])
Z([3,'*this'])
Z([a,[3,'winner-item swiper-type'],[[2,'%'],[[7],[3,'i']],[1,3]]])
Z([[6],[[7],[3,'item']],[3,'winTime']])
Z([[6],[[7],[3,'item']],[3,'isUserKing']])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_12=true;
var x=['./pages/marketing/lucky-coming/components/winner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_12_1()
var oLD=_n('view')
_rz(z,oLD,'class',0,e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,1,e,s,gg)){cMD.wxVkey=1
var lOD=_v()
_(cMD,lOD)
if(_oz(z,2,e,s,gg)){lOD.wxVkey=1
}
lOD.wxXCkey=1
}
var oND=_v()
_(oLD,oND)
if(_oz(z,3,e,s,gg)){oND.wxVkey=1
var aPD=_v()
_(oND,aPD)
var tQD=function(bSD,eRD,oTD,gg){
var oVD=_n('view')
_rz(z,oVD,'class',7,bSD,eRD,gg)
var fWD=_v()
_(oVD,fWD)
if(_oz(z,8,bSD,eRD,gg)){fWD.wxVkey=1
}
var cXD=_v()
_(oVD,cXD)
if(_oz(z,9,bSD,eRD,gg)){cXD.wxVkey=1
}
fWD.wxXCkey=1
cXD.wxXCkey=1
_(oTD,oVD)
return oTD
}
aPD.wxXCkey=2
_2z(z,5,tQD,e,s,gg,aPD,'item','i','*this')
}
cMD.wxXCkey=1
oND.wxXCkey=1
_(r,oLD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/components/winner/index.wxml'] = [$gwx73_XC_12, './pages/marketing/lucky-coming/components/winner/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/components/winner/index.wxml'] = $gwx73_XC_12( './pages/marketing/lucky-coming/components/winner/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/components/winner/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/components/winner/index.js";define("pages/marketing/lucky-coming/components/winner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../bases/component.js"),t=require("../../utils/log.js"),n=require("../../utils/api.js"),a={RULE_TEXT:"100%中奖·合法合规·概率公平",RECORDS:"中奖记录",TAG_KING:"好运王",WIN:"抽到了"};new e.JDComponent({properties:{props:{type:Object,default:{ruleText:"",luckyKing:null,winUser:[],ruleJumpUrl:""}},autoplay:{type:Boolean,default:!0},channel:{type:String,default:""},enter:{type:String,default:""}},data:{TEXT:a,interval:3e3,duration:3e3},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{handleTapRule:(0,n.throttle)(function(){t.ZwReport.click({eid:"W_jdgwxcx_bocaigame_rule"}),console.log("handleTapRule"),this.$goto("/pages/h5/index",{url:this.data.props.ruleJumpUrl||"https://pro.m.jd.com/mall/active/2uxV1rNopTJTSGJjYWN5oR1zJBMf/index.html"})}),handleTapRecords:(0,n.throttle)(function(){t.ZwReport.click({eid:"W_jdgwxcx_bocaigame_recordentry"}),console.log("handleTapRecords");var e=this.data,n=e.channel,a=e.enter;this.$goto("/pages/marketing/lucky-coming/pages/records/index",{channel:n,enter:a},"navigateTo")})}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/lucky-coming/components/winner/index.js'});require("pages/marketing/lucky-coming/components/winner/index.js");$gwx73_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_13 || [];
function gz$gwx73_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([3,'onGoHome'])
Z([3,'onNavBack'])
Z([[7],[3,'navbarData']])
Z([[7],[3,'retainBgImg']])
Z([3,'closeRetainModal'])
Z([[7],[3,'showRetain']])
Z([[7],[3,'retainType']])
Z([3,'closeErrorModal'])
Z([[7],[3,'btnText']])
Z([[7],[3,'icon']])
Z([[7],[3,'showErrorModal']])
Z([[7],[3,'showTopTitle']])
Z([[7],[3,'errorTips']])
Z([3,'setAssistModal'])
Z([[7],[3,'channel']])
Z([[7],[3,'itemId']])
Z([[7],[3,'showAssistModal']])
Z([[7],[3,'assistType']])
Z([[2,'==='],[[7],[3,'subCode']],[1,0]])
Z([3,'pageInit'])
Z([3,'lucky-coming'])
Z([a,[3,'background-position: 0 calc('],[[7],[3,'navHeight']],[3,'px - 200rpx); padding-top:'],[[7],[3,'navHeight']],[3,'px;']])
Z([[7],[3,'isOnShow']])
Z(z[15])
Z([[7],[3,'enter']])
Z([[7],[3,'publicityArea']])
Z(z[15])
Z([[7],[3,'drawArea']])
Z([[7],[3,'isLogin']])
Z([[7],[3,'isNewUser']])
Z([[6],[[7],[3,'controlInfo']],[3,'showNewUserGuide']])
Z([[7],[3,'resourceImg']])
Z([[7],[3,'resourceInfo']])
Z([[7],[3,'resourceUrl']])
Z(z[15])
Z(z[25])
Z([[7],[3,'showArea']])
Z([[2,'!=='],[[7],[3,'subCode']],[1,undefined]])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_13=true;
var x=['./pages/marketing/lucky-coming/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_13_1()
var c1D=_mz(z,'nav-bar',['bindgetnavinfo',0,'bindtriggergohome',1,'bindtriggernavback',1,'navBarData',2],[],e,s,gg)
_(r,c1D)
var o2D=_mz(z,'retain-modal',['bgImg',4,'bindconfirm',1,'show',2,'type',3],[],e,s,gg)
_(r,o2D)
var l3D=_mz(z,'modal',['bindconfirm',8,'btnText',1,'icon',2,'show',3,'showTopTitle',4,'title',5],[],e,s,gg)
_(r,l3D)
var a4D=_mz(z,'assist-modal',['bindsetAssistModal',14,'channel',1,'itemId',2,'show',3,'type',4],[],e,s,gg)
_(r,a4D)
var oZD=_v()
_(r,oZD)
if(_oz(z,19,e,s,gg)){oZD.wxVkey=1
var t5D=_mz(z,'view',['bindpagedatareload',20,'class',1,'style',2],[],e,s,gg)
var e6D=_mz(z,'winner-comp',['autoplay',23,'channel',1,'enter',2,'props',3],[],e,s,gg)
_(t5D,e6D)
var b7D=_mz(z,'lottery-comp',['channel',27,'initDrawArea',1,'isLogin',2,'isNewUser',3,'showNewUserGuide',4],[],e,s,gg)
var o8D=_mz(z,'resource-banner',['resourceImg',32,'resourceInfo',1,'resourceUrl',2],[],e,s,gg)
_(b7D,o8D)
var x9D=_mz(z,'lottery-list',['channel',35,'enter',1,'props',2],[],e,s,gg)
_(b7D,x9D)
_(t5D,b7D)
_(oZD,t5D)
}
else if(_oz(z,38,e,s,gg)){oZD.wxVkey=2
}
oZD.wxXCkey=1
oZD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/index.wxml'] = [$gwx73_XC_13, './pages/marketing/lucky-coming/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/index.wxml'] = $gwx73_XC_13( './pages/marketing/lucky-coming/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/index.js";define("pages/marketing/lucky-coming/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,a={red:0,green:0,blue:0};if("transparent"===e||void 0===e)return e;if(/#[0-9A-Fa-f]{6}/.test(e)){var o=e.replace("#","").replace(/([0-9A-Fa-f]{2})(?!$)/g,"$1-").split("-"),s=n(o,3),i=s[0],r=s[1],l=s[2];a.red=parseInt(i,16),a.green=parseInt(r,16),a.blue=parseInt(l,16)}return"rgba("+a.red+","+a.green+","+a.blue+","+t+")"}function t(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments[1],n=a({},c,e);return{title:n.shareTitle,path:t,imageUrl:n.shareImg}}var a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e},n=function(){function e(e,t){var a=[],n=!0,o=!1,s=void 0;try{for(var i,r=e[Symbol.iterator]();!(n=(i=r.next()).done)&&(a.push(i.value),!t||a.length!==t);n=!0);}catch(e){o=!0,s=e}finally{try{!n&&r.return&&r.return()}finally{if(o)throw s}}return a}return function(t,a){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,a);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),o=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}(require("../../../common/login/login")),s=require("../../../bases/page.js"),i=require("./utils/api.js"),r=require("./utils/log.js"),l=require("./utils/login"),c={shareImg:"https://img13.360buyimg.com/imagetools/jfs/t1/137974/39/32083/77420/63915531E8764a311/2ca7bac2e519ae99.png",shareTitle:"天天好运来，欧气滚滚来，分享我的好运，祝你好运加倍来！"};new s.JDPage({data:{navbarData:{navigationBarTextStyle:"white",backgroundValue:"rgba(0, 0, 0, 0)",isShowCapsule:!0,isCustom:!1,isCustomNavBack:!0,isCustomGoHome:!0,title:"免费抽水果"},navHeight:0,showRetain:!1,retainBgImg:"",retainType:"",hasNavBack:!1,isOnShow:!0,showArea:[],publicityArea:{ruleText:"",luckyKing:null,winUser:[]},controlInfo:{showNewUserGuide:!1},drawArea:[],isLogin:!1,isNewUser:!1,isShowHelper:!1,helperTitle:"",helperBtn:"",resourceImg:"",showTopTitle:!1,errorTips:"",btnText:"",icon:"close",assistType:"0",showAssistModal:!1,showErrorModal:!1,hasItemId:""},onLoad:function(e){var t=e.channel,a=void 0===t?"":t,n=e.enter,o=void 0===n?"":n,s=e.itemId,i=void 0===s?"":s;this.setData({channel:a,enter:o,itemId:i})},onReady:function(){},onShow:function(){var e=this;r.ZwReport.pv(),o.login({mode:"silent"}).then(function(t){e.pageInit()}).catch(function(t){e.pageInit()}),this.setData({hasNavBack:!1,isOnShow:!0})},onHide:function(){this.setData({isOnShow:!1}),r.ZwReport.pageUnload()},onUnload:function(){r.ZwReport.pageUnload()},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(e){var a=this;if(console.log(e),"button"==e.from){var n=e.target.dataset.assistInfo;if(1==n.assistStatus)return new Promise(function(e,o){var s=n.assistId,r=a.data.channel;(0,i.requestDataBySign)("bocai_startFission",{channel:r,assistTaskId:s}).then(function(n){var s=n.code,i=n.subCode,r=n.data;if(0==s&&0==i){var l=t(a.data.shareInfo,"pages/marketing/lucky-coming/index?enter=6&channel="+a.data.channel+"&itemId="+r);e(l)}else 123===i?a.setData({showErrorModal:!0,errorTips:"未绑定手机\n需要绑定手机号才能参与活动哦",btnText:"立即绑定",showTopTitle:!1,assistType:"noLogin",icon:"close"}):124===i?a.setData({showErrorModal:!0,errorTips:"你已经参与过啦\n同个手机号下只能有1个账号参与哦",btnText:"我知道了",showTopTitle:!1,assistType:"3",icon:"close"}):(wx.showToast({icon:"error",title:n.message}),o());a.pageInit()})});if(2==n.assistStatus){var o=(e.target.dataset.assistInfo||{}).itemId;return t(this.data.shareInfo,"pages/marketing/lucky-coming/index?enter=6&channel="+this.data.channel+"&itemId="+o)}return Promise.reject()}return this.data.shareInfo&&0!=this.data.shareInfo.shareSwitch?(r.ZwReport.click({eid:"W_jdgwxcx_bocaigame_share"}),t(this.data.shareInfo,"pages/marketing/lucky-coming/index?enter=3&channel="+this.data.channel)):Promise.reject()},pageInit:function(){var e=this,t=wx.getSystemInfoSync().platform;if("windows"!==t&&"mac"!==t){var n=this.data,o=n.channel,s=n.navbarData,l=n.enter,c=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:408,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"网络异常，请稍后再来~";wx.hideShareMenu({menus:["shareAppMessage"]}),e.setData({subCode:t,subCodeMsg:a})};(0,i.requestDataBySign)("bocaiGameMainPage",{channel:o},{verifyCode:"3d5f6"}).then(function(t){if(console.log("------ data: ",t),0!==t.code||0!==t.subCode)return e.setData({navbarData:a({},s,{navigationBarTextStyle:"black"})}),void c(t&&t.subCode,t&&t.message);if(t.data){var n=t.data,o=n.channel,i=n.userType,h=n.sceneId,u=n.shareInfo,d=n.userScene,g=0,p="";r.ZwReport.setCommonParams({enter:l,channel:o,userType:i,sceneId:h,userScene:d}),u&&!0===u.shareSwitch||(wx.hideShareMenu({menus:["shareAppMessage"]}),"3"===l&&(g=199,p="活动正在升级中，去首页逛逛吧")),e.setData(a({},t.data,{isLogin:1==h,isNewUser:1==i,subCode:g,subCodeMsg:p})),e.checkAssist()}else c()}).catch(function(e){console.log("bocaiGameMainPage:",e,e.message),c()})}else this.setData({navbarData:a({},s,{navigationBarTextStyle:"black"}),subCode:-1,subCodeMsg:"目前活动仅支持在手机端参与\n请更换设备进行体验哦~"})},checkAssist:function(){var e=this,t=this.data,a=t.channel,n=t.itemId,o=t.hasItemId,s=t.showAssistModal,r=t.showErrorModal;n&&o!==n?(0,i.requestDataBySign)("bocai_queryGuestAssist",{itemId:n,channel:a}).then(function(t){console.log("---------queryGuestAssist",o,n,t);var a=t.subCode,s=t.code,i=t.message;0===s&&0===a?e.setData({showAssistModal:!0,assistType:"0"}):[130,136].indexOf(a)>=0?getApp().event.emit("marketing:luckyComing:autoDialog"):102===a?e.setData({showErrorModal:!0,errorTips:"您还未登录\n登录后才能为好友助力哦~",btnText:"立即登录",icon:"nologin",assistType:"2",showTopTitle:!0}):[131,132,133,134].indexOf(a)>=0?e.setData({showErrorModal:!0,errorTips:i,btnText:"我也要免费抽",assistType:"3",icon:"close",showTopTitle:!0}):e.setData({showErrorModal:!0,errorTips:i||"活动太火爆了~去逛逛其他好货吧",btnText:"去领其他福利",assistType:"4",icon:"wait",showTopTitle:!0}),e.setData({hasItemId:n})}).catch(function(t){getApp().event.emit("marketing:luckyComing:autoDialog"),console.log("err queryGuestAssist:",t&&t.message),e.setData({hasItemId:n})}):s||r||(console.log("-------111"),getApp().event.emit("marketing:luckyComing:autoDialog"))},setNavInfo:function(e){console.log(e.detail),this.setData({navHeight:e.detail.navHeight})},onNavBack:(0,i.throttle)(function(){this.showRetainModal("back")}),onGoHome:(0,i.throttle)(function(){this.showRetainModal("home")}),showRetainModal:function(e){var t=this;console.log("showRetainModal:",e);var a=!1,n=this,o=function(){t.data.hasNavBack||a||(t.setData({hasNavBack:!0}),a=!0,console.log("showRetainModal 跳转-",e),"back"===e?wx.navigateBack():n.$goto("/pages/index/index"))};return 0!==this.data.subCode?(console.log("showRetainModal-主接口异常情况下，直接跳过"),void o()):(setTimeout(function(){a||(console.log("showRetainModal-timeout"),o())},3e3),(0,i.requestDataBySign)("miniTask_queryRetainPop",{source:"bocai-game"}).then(function(n){console.log("miniTask_queryRetainPop",n),n&&0===n.code&&0===n.subCode&&n.data&&n.data.bgImage&&!a?(a=!0,t.setData({showRetain:!0,retainBgImg:n.data.bgImage,retainType:e})):o()}).catch(function(e){console.log("miniTask_queryRetainPop: ",e&&e.message,a),o()}))},closeRetainModal:function(){this.setData({showRetain:!1})},handleClickToHelper:function(){this.setData({isShowHelper:!0,helperTitle:"今日邀请记录",helperBtn:"邀好友助力"})},setOpacity:function(t){this.setData({"navbarData.backgroundValue":e("#55016D",t)})},calculateNavConfig:function(e){var t=this.data.navHeight||0,a=void 0;a=e<=1/3*t?0:e<=t?(e-1/3*t)/(2/3*t):1,this.setOpacity(a)},onPageScroll:function(e){var t=(e||{}).scrollTop;this.calculateNavConfig(t),0===t&&this.setOpacity(0)},closeErrorModal:function(){var e=this.data,t=e.assistType,a=void 0===t?"":t,n=e.channel,o=e.enter;if(this.setData({showErrorModal:!1}),"noLogin"==a){var s="https://sec.m.jd.com/todo/bindMobile?s=1&returnURL="+encodeURIComponent("/pages/marketing/lucky-coming/index?enter="+o+"&channel="+n);console.log("-----------login",s),this.$goto(s)}else"2"==a?this.handelLogin():"4"==a?this.$goto("/pages/marketing/glb/glb/index?id=822&channel=fruit"):getApp().event.emit("marketing:luckyComing:autoDialog")},setAssistModal:function(e){var t=e.detail,a=t.showAssistModal,n=void 0!==a&&a,o=t.assistType,s=void 0===o?"":o;this.setData({showAssistModal:n,assistType:s})},handelLogin:function(){var e=this;console.log("handelLogin"),(0,l.login)({mode:"forced"}).then(function(t){console.log("登录成功",t),e.setData({hasItemId:""}),e.pageInit()}).catch(function(e){console.log("登录失败",e&&e.message),wx.showToast({icon:"none",title:e&&e.message,duration:2e3})})}});
},{isPage:true,isComponent:true,currentFile:'pages/marketing/lucky-coming/index.js'});require("pages/marketing/lucky-coming/index.js");$gwx73_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_14 || [];
function gz$gwx73_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lucky-list'])
Z([1,true])
Z([[7],[3,'noError']])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'lucky-list-box'])
Z([[6],[[7],[3,'item']],[3,'showTip']])
Z([[6],[[7],[3,'item']],[3,'kingIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_14=true;
var x=['./pages/marketing/lucky-coming/pages/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_14_1()
var fAE=_mz(z,'scroll-view',['class',0,'scrollY',1],[],e,s,gg)
var cBE=_v()
_(fAE,cBE)
if(_oz(z,2,e,s,gg)){cBE.wxVkey=1
var hCE=_v()
_(cBE,hCE)
var oDE=function(oFE,cEE,lGE,gg){
var tIE=_n('view')
_rz(z,tIE,'class',5,oFE,cEE,gg)
var eJE=_v()
_(tIE,eJE)
if(_oz(z,6,oFE,cEE,gg)){eJE.wxVkey=1
}
var bKE=_v()
_(tIE,bKE)
if(_oz(z,7,oFE,cEE,gg)){bKE.wxVkey=1
}
eJE.wxXCkey=1
bKE.wxXCkey=1
_(lGE,tIE)
return lGE
}
hCE.wxXCkey=2
_2z(z,3,oDE,e,s,gg,hCE,'item','index','index')
}
else{cBE.wxVkey=2
}
cBE.wxXCkey=1
_(r,fAE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/pages/list/index.wxml'] = [$gwx73_XC_14, './pages/marketing/lucky-coming/pages/list/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/pages/list/index.wxml'] = $gwx73_XC_14( './pages/marketing/lucky-coming/pages/list/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/pages/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/pages/list/index.js";define("pages/marketing/lucky-coming/pages/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var i in a)Object.prototype.hasOwnProperty.call(a,i)&&(e[i]=a[i])}return e},a=require("../../../../../bases/page.js"),i=require("../../utils/api.js"),r=require("../../utils/log.js");new a.JDPage({data:{noError:!0},onLoad:function(e){this.channel=e.channel,this.enter=e.enter,this.init()},onReady:function(){},onShow:function(){r.ZwReport.pv({pageId:"W_jdgwxcx_bocaigame_detailview",eid:"W_jdgwxcx_bocaigame_detailview"})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){this.init()},init:function(){var e=this;this.reload||(this.reload=!0,(0,i.requestDataBySign)("bocai_getList",{channel:this.channel}).then(function(a){0==a.code?(e.setData(t({noError:a.data&&a.data.list&&a.data.list.length},a.data)),a.data.shareSwitch||wx.hideShareMenu({menus:["shareAppMessage"]}),e.reportList={enter:e.enter,channel:a.data.channel,userType:a.data.userType,sceneId:a.data.sceneId},!e.report&&r.ZwReport.exposure({eid:"W_jdgwxcx_bocaigame_detailExpo",eparam:e.reportList}),e.report=!0):e.setData({noError:!1}),e.reload=!1}).catch(function(t){e.setData({noError:!1}),e.reload=!1}))},onShareAppMessage:function(){var e={shareImg:"https://img13.360buyimg.com/imagetools/jfs/t1/137974/39/32083/77420/63915531E8764a311/2ca7bac2e519ae99.png",shareTitle:"天天好运来，欧气滚滚来，分享我的好运，祝你好运加倍来！"},t=this.data.shareInfo||e;return{title:t.shareTitle,path:"pages/marketing/lucky-coming/index?enter=3&channel="+this.channel,imageUrl:t.shareImg}},selectItem:function(t){var a,n=this,s=t.currentTarget.dataset.index,o=this.data.list[s],c=o.isUpVote,l=o.floorId;this.setData((a={},e(a,"list["+s+"].showTip",!c),e(a,"list["+s+"].isUpVote",!c),a)),clearTimeout(this["timer"+s]),this["timer"+s]=setTimeout(function(){n.setData(e({},"list["+s+"].showTip",!1))},3e3),r.ZwReport.click({eid:"W_jdgwxcx_bocaigame_getlucky",eparam:this.reportList}),(0,i.requestDataBySign)("bocai_upVote",{channel:this.channel,floorId:l,isUpVote:c?0:1})},resetImg:function(e){var t=e.currentTarget.dataset,a=t.img,i=t.index;wx.previewImage({current:a,urls:this.data.list[i].imageList||[a]}),r.ZwReport.click({eid:"W_jdgwxcx_bocaigame_detail",eparam:this.reportList})}});
},{isPage:true,isComponent:true,currentFile:'pages/marketing/lucky-coming/pages/list/index.js'});require("pages/marketing/lucky-coming/pages/list/index.js");$gwx73_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_15 || [];
function gz$gwx73_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isDataReady']])
Z([[2,'>'],[[6],[[7],[3,'records']],[3,'length']],[1,0]])
Z([[7],[3,'records']])
Z([3,'*this'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'endTime']],[[6],[[7],[3,'item']],[3,'validTime']]])
Z([[2,'==='],[[6],[[7],[3,'records']],[3,'length']],[1,0]])
Z([[2,'==='],[[7],[3,'subCode']],[[7],[3,'subCodeNotLogin']]])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_15=true;
var x=['./pages/marketing/lucky-coming/pages/records/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_15_1()
var xME=_v()
_(r,xME)
if(_oz(z,0,e,s,gg)){xME.wxVkey=1
var oNE=_v()
_(xME,oNE)
if(_oz(z,1,e,s,gg)){oNE.wxVkey=1
var cPE=_v()
_(oNE,cPE)
var hQE=function(cSE,oRE,oTE,gg){
var aVE=_v()
_(oTE,aVE)
if(_oz(z,4,cSE,oRE,gg)){aVE.wxVkey=1
}
aVE.wxXCkey=1
return oTE
}
cPE.wxXCkey=2
_2z(z,2,hQE,e,s,gg,cPE,'item','index','*this')
}
var fOE=_v()
_(xME,fOE)
if(_oz(z,5,e,s,gg)){fOE.wxVkey=1
var tWE=_v()
_(fOE,tWE)
if(_oz(z,6,e,s,gg)){tWE.wxVkey=1
}
tWE.wxXCkey=1
}
oNE.wxXCkey=1
fOE.wxXCkey=1
}
xME.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/pages/records/index.wxml'] = [$gwx73_XC_15, './pages/marketing/lucky-coming/pages/records/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/pages/records/index.wxml'] = $gwx73_XC_15( './pages/marketing/lucky-coming/pages/records/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/pages/records/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/pages/records/index.js";define("pages/marketing/lucky-coming/pages/records/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var t=arguments[o];for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a])}return e},o=require("../../../../../bases/page.js"),t=require("../../utils/api.js"),a=require("../../utils/log.js"),n=require("../../utils/login.js"),i={DATA_EXPIRED:"过期",NO_REWARD:"暂无奖品～",REWARD_1:"去使用",REWARD_3:"去使用",REWARD_2:"查看状态",REWARD_4:"查看状态",REWARD_DEFAULT:"查看状态",ERROR:"网络异常，请稍后再来~",BOTTOM_TIP:"可到【京东购物小程序-个人中心】查看使用状态哦",LOADING:"加载中",BUTTON_LOGIN:"去登录",TOAST_VALID_1:"您的[X]即将到期，请尽快使用哦~如已使用请忽略",TOAST_VALID_0:"您的[X]已超过有效期"},s="https://img13.360buyimg.com/imagetools/jfs/t1/103265/24/35567/10584/6399741fE11f7511a/09f839ea5a07632b.png",r="https://img14.360buyimg.com/imagetools/jfs/t1/89525/24/35050/10033/63997970E87ca3407/8b54cc7e7a847e1b.png",c={1:r,2:r,3:s,4:s};new o.JDPage({data:{TEXT:i,IMG:c,subCodeNotLogin:102,records:[],isDataReady:!1,emptyTip:i.NO_REWARD},onLoad:function(e){this.channel=e.channel,this.enter=e.enter,console.log(this.channel,this.enter,"参数")},onReady:function(){},onShow:function(){a.ZwReport.pv({pageId:"W_jdgwxcx_bocaigame_recordview",eid:"W_jdgwxcx_bocaigame_recordview"}),this.onFetchRecords(!0)},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onTapStatus:function(e){if(e&&e.target&&e.target.dataset&&e.target.dataset.type){var o=this.data,t=o.records,n=o.TEXT,i=e.target.dataset.type;a.ZwReport.click({pageId:"W_jdgwxcx_bocaigame_recordview",eid:"W_jdgwxcx_bocaigame_record",eparam:{pageType:t.length>0?"1":"2",awardType:i}});var s=e.target.dataset.valid;if(void 0===s)this.$goto("/pages/h5/index",{url:"https://wqs.jd.com/my/redpacket.shtml"});else if(1===i||3===i){var r=e.target.dataset.sku;console.log("onTapStatus:",i,s,r);var c=1===i?"红包":"优惠券";wx.showToast({icon:"none",title:n["TOAST_VALID_"+(s?"1":"0")].replace("[X]",c),duration:3e3});var d=this;setTimeout(function(){r?s?d.$goto("/pages/pay/index/index",{sku:r,num:1}):d.$gotoItem({sku:r}):wx.showToast({icon:"none",title:n.ERROR,duration:2e3})},2e3)}else 2===i?this.$goto("/pages/h5/index",{url:"https://wqs.jd.com/my/redpacket.shtml"}):4===i?this.$goto("/pages/my_pages/coupon/coupon"):wx.showToast({icon:"none",title:n.ERROR,duration:2e3})}},onFetchRecords:function(){var o=this,n=arguments.length>0&&void 0!==arguments[0]&&arguments[0];console.log("onFetchRecords");var i=this.data,s=i.TEXT,r=i.subCodeNotLogin;!0===n&&wx.showLoading({title:s.LOADING});var c=this,d=function(){if(!c.data.isDataReady){!0===n&&wx.hideLoading();c.setData({isDataReady:!0,records:[],errorTip:s.ERROR,subCode:408}),a.ZwReport.setCommonParams({channel:c.channel,enter:c.enter,userType:"",sceneId:408===r?"2":"1"}),a.ZwReport.exposure({pageId:"W_jdgwxcx_bocaigame_recordview",eid:"W_jdgwxcx_bocaigame_recordExpo",eparam:{page_type:records.length>0?"1":"2"}})}};setTimeout(d,5e3),(0,t.requestDataBySign)("bocaiGameWinRecord",{channel:this.channel}).then(function(t){console.log("bocaiGameWinRecord:",t);var i=[],c=s.ERROR,d=0,g="",l=o.data.TEXT;0===t.code&&0===t.subCode?t.data&&((i=t.data.winResultList||[])&&0!==i.length||(c=s.NO_REWARD),g=t.data.userType,t.data.TEXT&&(l=e({},l,t.data.TEXT))):(c=t.message||s.ERROR,d=t.subCode),o.setData({isDataReady:!0,records:i,errorTip:c,subCode:d,TEXT:l}),!0===n&&wx.hideLoading(),a.ZwReport.setCommonParams({channel:o.channel,enter:o.enter,userType:g,sceneId:d===r?"2":"1"}),a.ZwReport.exposure({pageId:"W_jdgwxcx_bocaigame_recordview",eid:"W_jdgwxcx_bocaigame_recordExpo",eparam:{page_type:i.length>0?"1":"2"}})}).catch(function(e){console.log("bocaiGameWinRecord: error",e&&e.message),d()})},handelLogin:function(){var e=this;console.log("handelLogin"),(0,n.login)({mode:"forced"}).then(function(o){console.log("登录成功",o),e.onFetchRecords()}).catch(function(e){console.log("登录失败",e&&e.message),wx.showToast({icon:"none",title:e&&e.message,duration:2e3})})}});
},{isPage:true,isComponent:true,currentFile:'pages/marketing/lucky-coming/pages/records/index.js'});require("pages/marketing/lucky-coming/pages/records/index.js");