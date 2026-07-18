var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('finance-ext/components/ad-banner/index',{"component":true,"usingComponents":{"banner-swiper":"../swiper/index"}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/components/dialog/dialog',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/components/mini-program/mini-program',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/components/modal/modal',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/components/popup/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/components/swiper/index',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/components/toast/toast',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/pages/result/components/action-zone/action-zone',{"component":true,"usingComponents":{"mini-program":"../../../../components/mini-program/mini-program"}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/pages/result/components/coupon-modal/coupon-modal',{"component":true,"usingComponents":{"modal":"../../../../components/modal/modal","action-zone":"../action-zone/action-zone"}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/pages/result/components/platform-coupon-section/platform-coupon-section',{"usingComponents":{"platform-coupon":"../platform-coupon/platform-coupon"}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/pages/result/components/platform-coupon/platform-coupon',{"component":true,"usingComponents":{"action-zone":"../action-zone/action-zone"}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/pages/result/components/poi-coupon/poi-coupon',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/pages/result/components/share-coupon/share-coupon',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/pages/result/index',{"navigationBarTitleText":"支付详情","usingComponents":{"poi-coupon":"./components/poi-coupon/poi-coupon","platform-coupon-section":"./components/platform-coupon-section/platform-coupon-section","platform-coupon":"./components/platform-coupon/platform-coupon","coupon-modal":"./components/coupon-modal/coupon-modal","share-coupon":"./components/share-coupon/share-coupon","toast":"../../components/toast/toast","dialog":"../../components/dialog/dialog","banner":"../../components/ad-banner/index","popUp":"../../components/popup/index"}});__wxCodeSpace__.addComponentStaticConfig('finance-ext/pages/webview/index',{"usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("finance-ext/pages/result/components/platform-coupon/platform-coupon",["finance-ext/pages/result/components/platform-coupon/more-template","finance-ext/pages/result/components/platform-coupon/one-template"]);__wxCodeSpace__.addTemplateDependencies("finance-ext/pages/result/index",["finance-ext/pages/result/template/mtShareCoupons","finance-ext/pages/result/template/payFail","finance-ext/pages/result/template/result"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9 || [];
function gz$gwx9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_1)return __WXML_GLOBAL__.ops_cached.$gwx9_1
__WXML_GLOBAL__.ops_cached.$gwx9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'more'])
Z([3,'size \x3e 1'])
Z([a,[3,'coupon coupon-more '],[[2,'?:'],[[2,'<'],[[7],[3,'size']],[1,3]],[1,''],[[2,'?:'],[[2,'==='],[[7],[3,'size']],[1,3]],[1,'item-totalThenThree'],[1,'item-moreThenThree']]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'directAssign']],[1,1]],[[2,'!=='],[[7],[3,'code']],[1,404]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'directAssign']],[1,1]],[[2,'==='],[[7],[3,'couponSize']],[1,1]]])
Z([[7],[3,'couponId']])
Z([[7],[3,'couponPackInfo']])
Z([3,'single'])
Z([[7],[3,'miniProgarmData']])
Z([[7],[3,'isTurnToOuter']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_1);return __WXML_GLOBAL__.ops_cached.$gwx9_1
}
function gz$gwx9_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_2)return __WXML_GLOBAL__.ops_cached.$gwx9_2
__WXML_GLOBAL__.ops_cached.$gwx9_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'one'])
Z([[2,'==='],[[7],[3,'size']],[1,1]])
Z([3,'coupon coupon-only'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'directAssign']],[1,1]],[[2,'!=='],[[7],[3,'code']],[1,404]]])
Z([3,'coupon__action'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'directAssign']],[1,1]],[[2,'==='],[[7],[3,'couponSize']],[1,1]]])
Z([[7],[3,'couponId']])
Z([[7],[3,'couponPackInfo']])
Z([3,'single'])
Z([[7],[3,'miniProgarmData']])
Z([[7],[3,'isTurnToOuter']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_2);return __WXML_GLOBAL__.ops_cached.$gwx9_2
}
function gz$gwx9_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_3)return __WXML_GLOBAL__.ops_cached.$gwx9_3
__WXML_GLOBAL__.ops_cached.$gwx9_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'shareCoupon'])
Z([[2,'&&'],[[7],[3,'sharePoiCoupons']],[[6],[[7],[3,'sharePoiCoupons']],[3,'activityId']]])
Z([3,'onStepToShareOrRebateI'])
Z([[7],[3,'sharePoiCoupons']])
Z([[7],[3,'unionId']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_3);return __WXML_GLOBAL__.ops_cached.$gwx9_3
}
function gz$gwx9_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_4)return __WXML_GLOBAL__.ops_cached.$gwx9_4
__WXML_GLOBAL__.ops_cached.$gwx9_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'payFail'])
Z([3,'brand'])
Z([3,'https://s3plus.meituan.net/v1/mss_e2821d7f0cfe4ac1bf9202ecf9590e67/cdn-prod/file:a4938654/pay_fail.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_4);return __WXML_GLOBAL__.ops_cached.$gwx9_4
}
function gz$gwx9_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_5)return __WXML_GLOBAL__.ops_cached.$gwx9_5
__WXML_GLOBAL__.ops_cached.$gwx9_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'result'])
Z([3,'coupon-page'])
Z([3,'success-title-logo'])
Z([3,'https://s3plus.meituan.net/v1/mss_e2821d7f0cfe4ac1bf9202ecf9590e67/cdn-prod/file:456fdf20/successicon.png'])
Z([3,'coupon-head'])
Z([[6],[[7],[3,'poi']],[3,'tagsName']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLimited']]],[[7],[3,'isShowDpBtn']]])
Z([3,'coupon-price'])
Z([[6],[[7],[3,'getDiscountItems']],[3,'length']])
Z([3,'idx'])
Z([3,'itemName'])
Z([[7],[3,'getDiscountItems']])
Z([3,'key'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'idx']],[1,0]],[[2,'>='],[[6],[[7],[3,'getDiscountItems']],[3,'length']],[1,2]]])
Z([[2,'>'],[[6],[[7],[3,'getMemberBalance']],[3,'length']],[1,0]])
Z([[7],[3,'isShowActualFee']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_5);return __WXML_GLOBAL__.ops_cached.$gwx9_5
}
__WXML_GLOBAL__.ops_set.$gwx9=z;
__WXML_GLOBAL__.ops_init.$gwx9=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./finance-ext/pages/result/components/platform-coupon/more-template.wxml','./finance-ext/pages/result/components/platform-coupon/one-template.wxml','./finance-ext/pages/result/template/mtShareCoupons.wxml','./finance-ext/pages/result/template/payFail.wxml','./finance-ext/pages/result/template/result.wxml'];d_[x[0]]={}
d_[x[0]]["more"]=function(e,s,r,gg){
var z=gz$gwx9_1()
var b=x[0]+':more'
r.wxVkey=b
gg.f=$gdc(f_["./finance-ext/pages/result/components/platform-coupon/more-template.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
var cF=_mz(z,'action-zone',['couponId',5,'couponPackInfo',1,'from',2,'miniProgramParams',3,'openMiniProgram',4],[],e,s,gg)
_(fE,cF)
}
else{fE.wxVkey=2
}
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
_(oB,xC)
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
var m0=function(e,s,r,gg){
var z=gz$gwx9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["one"]=function(e,s,r,gg){
var z=gz$gwx9_2()
var b=x[1]+':one'
r.wxVkey=b
gg.f=$gdc(f_["./finance-ext/pages/result/components/platform-coupon/one-template.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_n('view')
_rz(z,fE,'class',4,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
var hG=_mz(z,'action-zone',['couponId',6,'couponPackInfo',1,'from',2,'miniProgramParams',3,'openMiniProgram',4],[],e,s,gg)
_(cF,hG)
}
else{cF.wxVkey=2
}
cF.wxXCkey=1
cF.wxXCkey=3
_(xC,fE)
oD.wxXCkey=1
_(oB,xC)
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
var m1=function(e,s,r,gg){
var z=gz$gwx9_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["shareCoupon"]=function(e,s,r,gg){
var z=gz$gwx9_3()
var b=x[2]+':shareCoupon'
r.wxVkey=b
gg.f=$gdc(f_["./finance-ext/pages/result/template/mtShareCoupons.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'share-coupon',['bind:stepToShareOrRebate',2,'item',1,'unionId',2],[],e,s,gg)
_(oB,xC)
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
var m2=function(e,s,r,gg){
var z=gz$gwx9_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["payFail"]=function(e,s,r,gg){
var z=gz$gwx9_4()
var b=x[3]+':payFail'
r.wxVkey=b
gg.f=$gdc(f_["./finance-ext/pages/result/template/payFail.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx9_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["result"]=function(e,s,r,gg){
var z=gz$gwx9_5()
var b=x[4]+':result'
r.wxVkey=b
gg.f=$gdc(f_["./finance-ext/pages/result/template/result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(oB,xC)
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
_(oB,oD)
var hG=_n('view')
_rz(z,hG,'class',7,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,8,e,s,gg)){oH.wxVkey=1
var lK=_v()
_(oH,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_v()
_(bO,xQ)
if(_oz(z,13,eN,tM,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
return bO
}
lK.wxXCkey=2
_2z(z,11,aL,e,s,gg,lK,'itemName','idx','key')
}
var cI=_v()
_(hG,cI)
if(_oz(z,14,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,15,e,s,gg)){oJ.wxVkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
_(oB,hG)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx9_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/components/platform-coupon/more-template.wxml'] = [$gwx9, './finance-ext/pages/result/components/platform-coupon/more-template.wxml'];else __wxAppCode__['finance-ext/pages/result/components/platform-coupon/more-template.wxml'] = $gwx9( './finance-ext/pages/result/components/platform-coupon/more-template.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/components/platform-coupon/one-template.wxml'] = [$gwx9, './finance-ext/pages/result/components/platform-coupon/one-template.wxml'];else __wxAppCode__['finance-ext/pages/result/components/platform-coupon/one-template.wxml'] = $gwx9( './finance-ext/pages/result/components/platform-coupon/one-template.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/template/mtShareCoupons.wxml'] = [$gwx9, './finance-ext/pages/result/template/mtShareCoupons.wxml'];else __wxAppCode__['finance-ext/pages/result/template/mtShareCoupons.wxml'] = $gwx9( './finance-ext/pages/result/template/mtShareCoupons.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/template/payFail.wxml'] = [$gwx9, './finance-ext/pages/result/template/payFail.wxml'];else __wxAppCode__['finance-ext/pages/result/template/payFail.wxml'] = $gwx9( './finance-ext/pages/result/template/payFail.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/template/result.wxml'] = [$gwx9, './finance-ext/pages/result/template/result.wxml'];else __wxAppCode__['finance-ext/pages/result/template/result.wxml'] = $gwx9( './finance-ext/pages/result/template/result.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/common/appId.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports.MT_LIFE_APPID="wxde8ac0a21135c07d",module.exports.MT_WM_APPID="wx2c348cf579062e56",module.exports.DP_POI_APPID="wx734c1ad7b3562129",module.exports.DP_REVIEW_APPID="wx734c1ad7b3562129",module.exports.MT_ZG_APPID="wxc147016e2b3bf9d6";
},{isPage:false,isComponent:false,currentFile:'finance-ext/common/appId.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/common/commonType.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports.PAYWAY="WEIXIN",module.exports.FROM="WEIXCX",module.exports.PAY_CHANNEL="FEIYU",module.exports.BIZTYPE={DIRECT_PAY:"DIRECT_PAY"};
},{isPage:false,isComponent:false,currentFile:'finance-ext/common/commonType.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/components/utils/addVisitTimes.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1}),e={prod:"https://qrapi.meituan.com",staging:"https://qrapi.st.meituan.com",test:"http://qrapi.zc.test.sankuai.com",local:"http://qrapi.zc.st.sankuai.com"};exports.default=function(a){var p=a.openId,i=a.appId,s=a.adId,r=a.env,d="".concat(e[r],"/api/marketing/addVisitTimes");t.request({url:d,method:"POST",data:{openId:p,appId:i,sourceId:parseInt(s,10)}})};
},{isPage:false,isComponent:false,currentFile:'finance-ext/components/utils/addVisitTimes.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/components/utils/mixin.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.reportBizParamMixins=exports.commonMixins=void 0;var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("./report.js");exports.commonMixins=Behavior({methods:{callMtAppBySdk:function(){var a=this,i=this.data,o=i.config,r=void 0===o?{}:o,n=i.reportConfig,l=void 0===n?{}:n,c=i.commonReportData,p=void 0===c?{}:c,d=r.value||{},s=d.appUrlTemplate,v=d.appFailUrl,m=d.adId,u=void 0===m?"":m,h=d.name,f=void 0===h?"":h;if(s&&v){var g=l.callNativeBySDKKey,y=void 0===g?"callNativeBySDK":g,w=l.callNativeSuccessKey,x=void 0===w?"callNativeSuccess":w,R=l.callNativeFailKey,_=void 0===R?"callNativeFail":R,N=l.downloadPageKey,P=void 0===N?"downloadPagePv":N,S=t(t({},this.getReportBizParam()),{},{current_comp_activity_id:u}),B=t(t({adId:u,name:f,env:r.env},p),{},{biz_param:JSON.stringify(S)});if(window.callNative&&"function"==typeof window.callNative){var U=this.handleLinkUrl(s),A=this.transToMtAppUrl(U);window.callNative(A,(function(t){var i=t.status;t.msg;(0,e.onReport)(y,B),i?(0,e.onReport)(x,B):((0,e.onReport)(_,B),(0,e.onReport)(P,B),location.href=v),a.callAppLoadingStatus=!1}),{type:"meituan"})}else this.callAppLoadingStatus=!1,(0,e.onReport)(P,B),location.href=v}else this.callAppLoadingStatus=!1},transToMtAppUrl:function(t){var e=this.getLchCode(t);return 0!==t.indexOf("imeituan://")&&e?"imeituan://www.meituan.com/web?url=".concat(encodeURIComponent(t),"&lch=").concat(e):t},getLchCode:function(t){for(var e=decodeURIComponent(t+"?").split("?",2)[1].split("&"),a=0,i=e.length;a<i;a++)if(0===e[a].indexOf("lch="))return e[a].replace(/^lch=/,"")},handleAppUrlTemplate:function(e){var a=this;return e.replace(/\{\{(\w+)\}\}/g,(function(t,e){return e in a.data.extraParams?a.data.extraParams[e]:t})).replace(/\{\{(\w+)\}\}/g,(function(e,i){var o=a.data.config,r=(void 0===o?{}:o).value||{},n=r.configForHamlets||{},l=t(t({},r),n);return i in l?l[i]:e}))},handleLinkUrl:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return this.handleAppUrlTemplate(t)},getReportBizParam:a}});function a(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",e=this.data.config.value.configForHamlets,a=e||{},i=a.marketActivityId,o=this.data.commonReportData.biz_param||"{}";try{o=JSON.parse(o)}catch(t){o={}}return i&&-1!==i&&(o.market_activity_id=i),t&&(o.current_comp_activity_id=t),o}exports.reportBizParamMixins=Behavior({methods:{getReportBizParam:a}});
},{isPage:false,isComponent:false,currentFile:'finance-ext/components/utils/mixin.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/components/utils/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../@babel/runtime/helpers/objectSpread2"),i=getApp(),o=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=e||{},r=o.cid,n=void 0===r?"":r,d=o.mid,l=void 0===d?"":d,c=o.bid,v=void 0===c?"":c,a=t({},i);return a.client_timestamp=Date.now(),a.page_id=n,a.module_id=l,a.event_id=v,a},r=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=i&&i.owl,r=o&&o.newMetric();o&&r&&e&&t&&(r.setTags(t),r.setMetric(e,1),r.report())};module.exports={onReport:function(){var i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};try{var d=i,l=t({},n);i&&"object"===e(i)&&(d=i.bid||i.cid,l=o(i,n)),r(d,l)}catch(e){console.log("上报异常",i)}}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/components/utils/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/components/utils/utils.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1});module.exports={jumpUrl:function(a){var n=a.turnType,t=void 0===n?1:n,i=a.turnUrl,r=void 0===i?"":i,o=a.turnAppId,p=void 0===o?"":o;if(t&&(6===t||r))switch(t){case 2:e.navigateTo({url:"/finance-ext/pages/webview/index?target=".concat(encodeURIComponent(r))});break;case 5:e.navigateTo({url:r});break;case 6:p&&e.navigateToMiniProgram({appId:p,path:r,fail:function(e){return console.log(e)}})}}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/components/utils/utils.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/getHost.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./host.js"),t={getOpenId:"/brunch/applet/user/mt-user-info",encryptedData:"/brunch/applet/unionid",saveComment4BC:"/brunch/applet/review",initTrade:"/api/trade/initTrade",initTradeNew:"/api/trade/initTradeNew",getServerTime:"/api/xcx/checkTimestamp",newSysConfig:"/api/sys/newSysConfig",getActivityInfo:"/api/activity/getActivityInfo",checkActivityOrder:"/api/activity/checkActivityOrder",receiveCoupon:"/api/activity/receiveCoupon",sendWMCoupon:"/api/promotion/wm/v2/coupon/send",getMobile:"/api/xcx/comment/getMobile",queryTags:"/api/comment/queryTags",saveComment:"/api/comment/saveCommentForXcx",uploadImage:"/api/uploadPic",getUnionId:"/api/usercenter/queryUnionIdByOpenIdAndAppId",saveUnionId:"/api/usercenter/saveUser",getReceivableCoupons:"/api/promotion/user/coupons/receivable",assignCouponPack:"/api/wxapp/coupon/promotion/user/share/pack/assign",assignCoupon:"/api/wxapp/coupon/promotion/user/share/coupon/assign",assignList:"/api/wxapp/coupon/promotion/user/share/assign/list",getCityId:"/api/wxapp/coupon/worldcup/zcm/ad/city",getUserByUnionId:"/api/xcx/comment/getUserByUnionId",queryOrder:"/api/xcx/comment/queryOrder",adpLog:"/api-ad/adp/log",getAds:"/api-ad/baymax/fehub/normAds",getReviewInfo:"/api/xcx/comment/getReviewInfo",getPoiImg:"/api/xcx/comment/getPoiImg",getMccConfig:"/api/xcx/comment/getMccConfig",reviewIsLimited:"/api/xcx/comment/reviewIsLimited",getCommentSetting:"/api/qrcodecomment/queryCommentSetting",getCommentResult:"/api/qrcodecomment/queryCommentResult",stepMtDianping:"/commentForPoi",getAwardRate:"/api/award/activity",getCityRate:"/api/award/cityRate"},o={getOpenId:"TOUCHHOST",encryptedData:"TOUCHHOST",saveComment4BC:"TOUCHHOST"},i={queryPayStatus:"/api/common/-/wx/pay/queryPayStatus",getPoi:"/api/common/-/sys/getPoiInfoExtByUuid",queryOrder:"/v1/xcx/comment/queryOrder",getCommentSetting:"/api/common/-/qrcodecomment/queryCommentSetting",checkPoiLimit:"/api/common/-/qrcodecomment/checkPoiLimit",getCommentResult:"/api/common/-/qrcodecomment/queryCommentResult",hasCollect:"/api/collect/-/collect/hasCollect",addCollectPoi:"/api/collect/-/collect/addCollectPoi",cancelCollectPoi:"/api/collect/-/collect/cancelCollectPoi",syncCollectPoi:"/api/collect/-/collect/syncCollectPoi",mtCouponsList:"/api/promotion/-/chameleon/user/platform/coupon/direct/assignNew",mtCouponsAssign:"/api/promotion/-/chameleon/user/platform/coupon/assign",getPlatformActivityConfig:"/api/coupon/getPlatformActivityConfig",getComponentsOfPage:"/api/marketing/getComponentsOfPage",poiConvert:"/v1/xcx/poiconvert"};module.exports={getServerHost:function(i){return"getUnionId"===i||"saveUnionId"===i?e.QRCOMMENTHOST()+t[i]:o[i]?e[o[i]]()+t[i]:e.QRCODEHOST()+t[i]},getXCXHost:{mf:"/finance-ext/pages/mf/mf",mfmenupay:"/finance-ext/pages/mfmenupay/mfmenupay",mfkeyboardpay:"/finance-ext/pages/mfkeyboardpay/mfkeyboardpay",mfresult:"/finance-ext/pages/mfresult/mfresult"},getMarketAdvertisePath:function(o){return e.QRCOMMENTHOST()+t[o]},getQrApiHost:function(t){return e.QRAPI()+i[t]}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/getHost.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/host.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={QRCODEHOST:function(){return{prod:"https://qrcode.meituan.com",st:"https://qr.zc.st.meituan.com",dev:"https://qr.zc.st.meituan.com",test:"http://qr.zc.test.sankuai.com"}[getApp().globalData.finance_env]||"https://qrcode.meituan.com"},TOUCHHOST:function(){return{prod:"https://i.meituan.com",st:"https://i.meituan.com",dev:"http://brunch1.i.test.meituan.com"}[getApp().globalData.finance_env]||"https://i.meituan.com"},QRCOMMENTHOST:function(){return{prod:"https://qrcomment.meituan.com",st:"https://qrcomment.zc.st.meituan.com",dev:"http://qrcommentfe.zc.dev.sankuai.com",test:"http://qrcomment.zc.test.sankuai.com"}[getApp().globalData.finance_env]||"https://qrcomment.meituan.com"},QRAPI:function(){return{prod:"https://qrapi.meituan.com",st:"https://qrapi.st.meituan.com",dev:"https://qrapi.meituan.com"}[getApp().globalData.finance_env]||"https://qrapi.meituan.com"}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/host.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/npm/@mtfe/zcm-user-fe-utils/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("./utils/checkParams.js"),a=r.checkParams,c=r.checkUrlParams;module.exports={checkUrlParams:c,checkParams:a};
},{isPage:false,isComponent:false,currentFile:'finance-ext/npm/@mtfe/zcm-user-fe-utils/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/npm/@mtfe/zcm-user-fe-utils/utils/checkParams.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../../../../@babel/runtime/helpers/typeof");function e(e,s){return"number-string"===s?/^[0-9]*$/.test(e):r(e)===s}function s(r,s,t){for(var a=s.length-1;a>=0;a--){var n=s[a],c=r[n];if(void 0!==c&&""!==c&&"undefined"!==c){var u=t[n],i=!0;switch(u.constructor){case Function:i=u(c);break;case RegExp:i=u.test(c);break;case String:i=e(c,u)}i&&s.splice(a,1)}}return s}function t(r){var e=r.params,t=r.paramRules;try{if(!e)return{msg:"参数缺失：params",success:!1};if(!t)return{data:{isOK:!0,errorKeys:[],warningKeys:[]},success:!0};var a=t.errorRule,n=void 0===a?{}:a,c=t.warningRule,u=void 0===c?{}:c,i=Object.keys(n),o=Object.keys(u);return i=s(e,i,n),o=s(e,o,u),{data:{isOK:!(i.length||o.length),errorKeys:i,warningKeys:o},success:!0}}catch(r){return{msg:"校验方法执行异常",success:!1}}}module.exports={checkUrlParams:function(r){var e=r.url,s=r.paramRules;return e?t({params:function(r){try{var e=r.split("?")[1].split("&"),s={};return e.forEach((function(r){var e=(r=r.split("=")).shift(),t=r.join("=");s[e]=t})),s}catch(r){return{}}}(e),paramRules:s}):{msg:"参数缺失：url",success:!1}},checkParams:t};
},{isPage:false,isComponent:false,currentFile:'finance-ext/npm/@mtfe/zcm-user-fe-utils/utils/checkParams.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/pages/result/config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;Object.defineProperty(exports,"__esModule",{value:!0}),exports.platformBgs=exports.PLATFORM_XCX_URL=exports.PLATFORM_URLS=exports.PLATFORM_TYPE=exports.PLATFORM_NAME=exports.PLATFORM_MAP=exports.PLATFORM_LOGOS=exports.PLATFORM_COPYWRITING=exports.PLATFORM_BG=exports.PLATFORM_APPID=exports.PLATFORM_ACTION_TYPE=exports.PAY_SERVICE_ID=exports.PAYWAY=exports.INTERFACE_VERSION=exports.ACTIVE_PLATFORM_TYPE=void 0;var t=require("../../../@babel/runtime/helpers/defineProperty"),o=e(require("../../common/appId.js")),p="https://s3plus.meituan.net/v1/mss_e2821d7f0cfe4ac1bf9202ecf9590e67/cdn-prod/file:a4938654",P=exports.PLATFORM_MAP={DC:1,WM:2,LX:3,DDCY:4,ZG:6,SJ:99,DP:7,MP:8,DZ:9,HF:10},r=(exports.ACTIVE_PLATFORM_TYPE=[P.DC,P.WM,P.LX,P.DDCY,P.ZG,P.DP,P.MP,P.DZ,P.HF],exports.PLATFORM_TYPE=t(t(t(t(t(t(t(t(t({},P.DC,"美团打车"),P.WM,"美团外卖"),P.LX,"美团旅行"),P.DDCY,"到店餐饮"),P.ZG,"美团民宿"),P.DP,"大众点评"),P.MP,"美团门票"),P.DZ,"美团玩乐券"),P.HF,"话费充值红包"),exports.PLATFORM_ACTION_TYPE=t(t(t(t(t(t(t({},P.DC,"打车"),P.WM,"点餐"),P.LX,"预订"),P.DDCY,"使用"),P.ZG,"预订"),P.SJ,""),P.DP,"使用"),exports.PLATFORM_APPID=t(t(t({},P.WM,o.default.MT_WM_APPID),P.ZG,o.default.MT_ZG_APPID),P.DP,o.default.DP_POI_APPID),exports.PLATFORM_LOGOS=t(t(t(t(t(t({},P.DC,"".concat(p,"/dc_3x.png")),P.WM,"".concat(p,"/wm_3x.png")),P.LX,"".concat(p,"/lx_3x.png")),P.DDCY,"".concat(p,"/ddcy_3x.png")),P.ZG,"".concat(p,"/zg_3x.png")),P.DP,"".concat(p,"/dp_3x.png")),exports.PLATFORM_BG=t(t(t(t(t(t(t({},P.DC,"".concat(p,"/bg_dc01.jpg")),P.WM,"".concat(p,"/bg_wm01.jpg")),P.LX,"".concat(p,"/bg_lx01.jpg")),P.DDCY,"".concat(p,"/bg_ddcy01.jpg")),P.SJ,"".concat(p,"/bg_sj01.jpg")),P.ZG,"".concat(p,"/bg_zg01.jpg")),P.DP,"".concat(p,"/bg_dp01.jpg")));exports.platformBgs=Object.keys(r).map((function(e){return r[e]})),exports.PLATFORM_URLS=t(t(t(t(t(t({},P.DC,"打车"),P.WM,"外卖"),P.LX,"旅行"),P.SJ,"商家"),P.ZG,"榛果"),P.DP,"点评"),exports.PLATFORM_XCX_URL=t(t(t(t(t({},P.DDCY,"/search/pages/search/search?cateId=1"),P.LX,"/index/pages/hotel/index?wxsource=7003"),P.MP,"/ticket/pages/index/index"),P.DZ,"/index/pages/h5/h5?weburl=https%3A%2F%2Fg.meituan.com%2Fav%2Frainbow%2F2059968%2Findex.html%3Fproduct%3Dmtwxapp%26utm_source%3Dsdhz&f_wxUserInfo=0&f_userId=0&f_token=0&f_openId=1&f_utm=0&f_ci=0&f_pos=0"),P.HF,"/my-coupon/pages/coupons/coupons"),exports.PLATFORM_NAME=t(t(t(t(t(t(t(t(t(t({},P.DC,"美团打车优惠券"),P.WM,"美团外卖优惠券"),P.LX,"美团酒店优惠券"),P.DDCY,"餐饮团购抵用券"),P.ZG,"美团民宿公寓优惠券"),P.DP,"大众点评通用券"),P.MP,"美团景点门票券"),P.SJ,"优惠券"),P.DZ,"美团玩乐券"),P.HF,"话费充值红包"),exports.PAYWAY={MEITUAN:0,WEIXIN:1,ALIPAY:2,POS:101},exports.PAY_SERVICE_ID={MEITUAN:0,WEIXIN:1,ALIPAY:2,POS:101},exports.PLATFORM_COPYWRITING=t({},P.SJ,["1.下次到店使用微信支付抵用优惠券","2.优惠券仅限美团智能支付旗下产品使用","3.优惠券不可以叠加使用"]),exports.INTERFACE_VERSION={version:"v6.0",origin:3};
},{isPage:false,isComponent:false,currentFile:'finance-ext/pages/result/config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/pages/result/data/coupon.config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={CX:{type:1,title:"美团打车",logo:"logo_cx_yhq.png",modalbg:"cx_yhq_bg.png",receiveBtn:"立即领取",receivedBtn:"去打车"},WM:{type:2,title:"美团外卖",logo:"logo_wm_yhq.png",modalbg:"wm_yhq_bg.png",modalBtn:!0,receiveBtn:"立即领取",receivedBtn:"去点餐"},DF:{type:3,title:"美团商家",logo:"logo_wm_yhq.png",modalbg:"bg_poiCoupon.png",modalBtn:!1,receiveBtn:"立即领取",receivedBtn:"去领取"}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/pages/result/data/coupon.config.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/pages/result/data/oceanConfig.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a="c_smartpay_c_zhifuwanchengye",_={pv:{cid:a,mid:"",bid:a},sBannerPV:{cid:a,mid:"smartpay_c_oldbanner",bid:"b_smartpay_c_oldbanner_mv"},sBannerClick:{cid:a,mid:"smartpay_c_oldbanner",bid:"b_smartpay_c_oldbanner_mc"},bannerPV:{cid:a,mid:"smartpay_c_banner",bid:"b_smartpay_c_banner_mv"},bannerClick:{cid:a,mid:"smartpay_c_banner",bid:"b_smartpay_c_banner_mc"},popUpPV:{cid:a,mid:"smartpay_c_4ik3460t",bid:"b_smartpay_c_4ik3460t_mv"},popUpClick:{cid:a,mid:"smartpay_c_4ik3460t",bid:"b_smartpay_c_4ik3460t_mc"},mtCouponPV:{cid:a,mid:"smartpay_c_pingtaiquan",bid:"b_smartpay_c_pingtaiquan_mv"}};module.exports={RESULT:_};
},{isPage:false,isComponent:false,currentFile:'finance-ext/pages/result/data/oceanConfig.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/pages/result/data/types.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={PAY_TYPE:{WXBC:0,WXCB:1,ALIBC:2,ALICB:3},PAY_CHANNEL:{WX:0,ALI:1},PAY_WAY:{WEIXIN:0,ALIPAY:1,DIANPING:2,MEITUAN:3,OTHER:5},SERVICE_ID:{ALL:-1,QRCODE:0,POS:1,HYB:2,MINI_PROGRAM:3,BLACK_BOX:4,WHITE_BOX:5,E_COM_APP:6},PLAT_FORM:{1:"CX",2:"WM"},ACTIVITY_TYPE:{ALL_TYPE:-1,WE_CHAT:0,FOOD:1,POINT:2,CONSUME_REWARD:3,FULL_DISCOUNT:4,SHARED_CARD:5,TEMPLATE:6,WAIMAI:7,MEMBER_CARD:8,PAYDISCOUNT:9,HYB:10,SHARE_REBATE:11},PAY_WAY_POICOUPON:{WEIXIN:{type:0,name:"weixin"},ALIPAY:{type:1,name:"alipay"},DIANPING:{type:2,name:"dianping"},MEITUAN:{type:3,name:"meituan"},OTHER:{type:5,name:"other"}}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/pages/result/data/types.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/pages/result/tools/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1}),e=require("../../../utils/util.js"),t=(require("../../../getHost.js").getServerHost,require("../../../utils/request.js").request,require("../../../utils/report.js").report),i=require("../../../utils/login.js"),o=i.WXGetUserInfo,r=i.saveUnionId;function c(i,r,c){return new Promise((function(r,u){(function(i,o){return new Promise((function(r,c){t("finance_comment_tips",{isfirst:o,page:i}),e.showModal({title:"提示",content:i?"授权后才能评价，请设置授权":"授权后才能领券，请设置授权",cancelText:"取消",confirmText:"去设置",success:function(u){u.confirm?n.openSetting({success:function(n){n.authSetting&&n.authSetting["scope.userInfo"]&&(t("finance_comment_open_set",{isfirst:o,page:i}),r())}}):(e.showModal({title:"提示",content:i?"评论失败":"领券失败",confirmText:"确定",showCancel:!1}),c()),t("finance_comment_confirm_status",{isfirst:o,page:i,confirm:u&&u.confirm?1:0,cancel:u&&u.cancel?1:0})}})}))})(i,c).then((function(){o(!0).then((function(n){n.unionId&&r(n.unionId)}))}),(function(){u()}))}))}module.exports={getUnionId:function(n,e,i,u){return new Promise((function(s,f){if(e)console.log("getUnionId-追踪unionId",e),s(e);else if(i){var a={openid:n,unionid:e,page:u,isfirst:i};t("finance_comment_auth",a),o(!0).then((function(e){var i=e.unionId;console.log("getUnionId-追踪unionId-进入微信授权",i),t("finance_comment_auth_agree",a),r(n,i),s(i)}),(function(){t("finance_comment_auth_refuse",a),c(u,n,i).then((function(n){console.log("getUnionId-追踪unionId-微信拒绝授权",n),s(n)}),(function(){f()}))}))}else c(u,n,i).then((function(n){s(n)}),(function(){f()}))}))},getPageUrl:function(){var n=getCurrentPages()||[];return n.length?n[n.length-1].__route__:""},bindGetUserinfo:function(n){return new Promise((function(e,t){console.log(n),/ok/i.test(n.detail.errMsg)?e(n):t(n)}))}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/pages/result/tools/login.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/pages/result/tools/pay.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1}),e=require("../../../getHost.js").getQrApiHost,a=require("./reportParam.js").reportNew,n=["INITED","INIT_SUCC","INIT_FAIL","PAY_SUCCESS","PAY_FAIL","PAY_CANCEL"],o={11:"subBalance",12:"subCredit",13:"subCoupon",15:"subRebate",31:"subActivity",41:"subPlatform"},r=c({totalText:{type:"优惠",money:"抵扣合计 ¥"},subActivity:{type:"商家立减",money:"¥"},subCoupon:{type:"商家代金券",money:"¥"},subCredit:{type:"积分抵扣",money:"¥"}}),u=c({totalText:{type:"余额支付",money:"¥"},subRebate:{type:"余额支付",money:"¥"},subBalance:{type:"余额支付",money:"¥"}});function s(t){t=Number(t)||0;for(var e="".concat(t).split("");e.length<3;)e.unshift("0");return e.splice(e.length-2,0,"."),Number(e.join(""))}function i(t){var e=t.data||{},n=r(e),o=u(e),s=n.arrInfo,i=o.arrInfo,c=(Number(o.sumCount)+Number(e.moneyString||0)).toFixed(2),d=Boolean(Number(o.sumCount)),m=(this.data||{}).openId;return s.length>1&&a("finance_result_total_discount",{payOrderId:e.payOrderId,openId:m}),this.setData({payInfo:e,getDiscountItems:s,getMemberBalance:i,payStat:e.payStat,payInfoMoneyCountMember:c,isShowActualFee:d}),e}function c(t){return function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=[],n=0;if(Object.keys(t).forEach((function(o){if(e[o]){var r=Object.assign({},t[o]);r.money+=e[o],n+=parseFloat(e[o]),a.push(r)}})),a.length>1){var o=Object.assign({},t.totalText);o.money+=n.toFixed(2),a.unshift(o)}return{arrInfo:a,sumCount:n}}}module.exports={pollingOrder:function(t,e){var a=this,r=this,u={};return new Promise((function(c,d){a.queryPayStatus(t,e,(function(t){var e;t.data=((e=t.data).openId=e.outerUserId,e.originFee=s(e.originFee),e.moneyString=s(e.actualFee),e.money=e.actualFee,e.payStat=n[e.payStatus],(e.marketingInfoList||[]).forEach((function(t){var a=t.marketingType;a in o&&(e[o[a]]=s(t.discountAmount),e["".concat(o[a],"AssetsId")]=t.useMarketingAssets||"",e["".concat(o[a],"DisplayText")]=t.displayText||"")})),e),t&&t.data&&"PAY_SUCCESS"===t.data.payStat?c(i.call(r,t)):d()}),u)}))},showFailStat:function(){this.setData({payStat:"PAY_FAIL",payFail:{msg:"",result:"支付失败"}})},queryPayStatus:function(a,n,o,r){var u=r[a];u||(u=r[a]={time:+new Date,count:0});var s=+new Date,i=100*Math.sqrt(Math.pow(u.count,3))+200;if(u.count>6||u.time+5e3<s)o();else{u.count++;var c=this;t.request({url:e("queryPayStatus"),data:{userOrderId:a,payOrderId:n},method:"POST",header:{"content-type":"application/json"},success:function(t){t.data&&t.data.data&&0===t.data.code?o(t.data):setTimeout((function(){c.queryPayStatus(a,n,o,r)}),i)}})}},getCommentSetting:function(a){if(a)return new Promise((function(n){t.request({url:e("getCommentSetting"),method:"GET",data:{shopId:a},success:function(t){t.data&&n(t.data)},fail:function(){console.error("getCommentSetting_ERROR")}})}))},getCommentResult:function(a){var n=this;return new Promise((function(){t.request({url:e("getCommentResult"),method:"POST",data:a,success:function(t){if(t.data&&t.data.data){var e=t.data.data||{};n.setData({rated:e.result})}},fail:function(){console.error("getCommentResult_ERROR")}})}))}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/pages/result/tools/pay.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/pages/result/tools/platformCoupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1}),t=require("../../../utils/util.js"),r=require("../../../common/appId.js").MT_LIFE_APPID,o=require("../data/types.js"),n=o.PAY_WAY,i=o.SERVICE_ID,a=require("../config.js").INTERFACE_VERSION,s=require("../../../getHost.js").getQrApiHost;module.exports={getMtCoupons:function(t){var o=t.payInfo,p=void 0===o?{}:o,d=t.poi,u=void 0===d?{}:d,I=t.mtUserId,c=t.pageSource,f={poiId:u.poiId,stringPoiId:u.poiId,openId:p.openId,appId:r,payAmount:p.money,payOrderId:p.payOrderId,payWay:n.WEIXIN,serviceId:i.MINI_PROGRAM};if(f=Object.assign(f,a),I&&(f.mtUserId=I),"pay"===c){var m=function(){var t=e.getStorageSync("finance_mtCoupon_preAssign");try{return t.map((function(e){return{platformType:e.platformType,token:e.token}}))}catch(e){t=""}return t}();m&&m.length&&(f.preAssignList=m)}return new Promise((function(t,r){e.request({url:s("mtCouponsList"),data:f,method:"POST",success:function(o){o&&o.data&&0===o.data.code||r(),f.preAssignList&&e.removeStorage({key:"finance_mtCoupon_preAssign"}),t(o.data)},fail:function(e){r({err:e})}})}))},assignMtCoupons:function(o){var p=o.platformType,d=o.userId,u=o.payInfo,I=void 0===u?{}:u,c=o.poi,f=void 0===c?{}:c,m={poiId:f.poiId,stringPoiId:f.poiId,openId:I.openId,appId:r,mtUserId:d,platformType:p,payAmount:I.money,payOrderId:I.payOrderId,payWay:n.WEIXIN,serviceId:i.MINI_PROGRAM,platfrom:13};return m=Object.assign(m,a),new Promise((function(r,o){e.request({url:t.formatUrl(s("mtCouponsAssign"),m),success:function(e){e&&e.data&&0===e.data.code&&r(e.data)},fail:function(e){o({err:e})}})}))},getPlatformActivityConfig:function(t){return new Promise((function(r,o){e.request({url:s("getPlatformActivityConfig"),method:"POST",data:t,success:function(e){e&&e.data&&200===e.data.code?r(e.data):o({err:"平台券配置获取失败"})},fail:function(e){o({err:e})}})}))}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/pages/result/tools/platformCoupon.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/pages/result/tools/poi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1}),r=require("../../../utils/util.js"),t=require("../../../getHost.js").getQrApiHost,i=require("../data/types.js"),o=(i.ACTIVITY_TYPE,i.SERVICE_ID,i.PAY_WAY_POICOUPON,require("../../../common/appId.js").MT_LIFE_APPID,require("../../../common/commonType.js")),a=o.PAYWAY,s=o.FROM,u=(require("./login.js").getUnionId,require("../data/coupon.config.js"),require("../config.js").INTERFACE_VERSION,require("./reportParam.js").reportNew);module.exports={getPoiInfo:function(i){var o=this;return new Promise((function(n,p){e.request({url:r.formatUrl(t("getPoi"),{uuid:i,payWay:a,from:s}),success:function(e){if(!e.data||!e.data.data)return!1;var r=e.data.data;o.setData({poi:r}),u("poitag_pay_result",{poitagsCategory:r.poitagsCategory||"",poiId:r.poiId}),n(r)}})}))}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/pages/result/tools/poi.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/pages/result/tools/rate.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../getHost.js"),e=require("../../../utils/orderReview.js"),a=e.checkReviewIsLimited,r=e.poiConvert,o=require("./pay.js").getCommentSetting,d=require("./reportParam.js").reportNew,n=require("../../../utils/util.js").formateDate;module.exports={initRate:function(e){var i=e.payInfo,p=void 0===i?{}:i,s=e.orderInfo,I=void 0===s?{}:s,y=e.options,m=void 0===y?{}:y,u=e.source,c=this;p.money||I.totalFee?Promise.all([a(m.poiId||I.poid,p.money||I.totalFee),o(m.poiId||I.poid)]).then((function(e){var a=e[0].result;if(c.setData({isLimited:a}),!a&&e[1]&&e[1].data){var o=e[1].data||{},i=!!m.needTransformPoi||1===Math.abs(o.isOpen),s=2===Number(o.platType)||-1===Number(o.isOpen);if(c.setData({isShowDpBtn:i,turnUrlType:s}),i)if(s)"pay"===u?(d("finance_result_dpshow",{transactionId:p.tradeId,openId:m.openId}),c.setData({orderId:p.tradeId||"","extraData.shopId":m.poiId||"","extraData.orderId":p.tradeId||"","extraData.extInfo.paytime":p.notifyTime||"","extraData.extInfo.amount":p.money||""})):m.needTransformPoi?r(I.poid).then((function(t){c.setData({ratePoiEnv:"dp",orderId:I.transactionId||"","extraData.shopId":t.dpPoiId||"","extraData.env":"dp","extraData.orderId":I.transactionId||"","extraData.extInfo.paychannel":I.payTypeOutEnum||"","extraData.extInfo.paytime":n(+I.payTime,"yyyy-MM-dd HH:mm:ss")||"","extraData.extInfo.amount":I.totalFee||""})})).catch((function(){c.setData({orderId:I.transactionId||"","extraData.shopId":I.poid||"","extraData.orderId":I.transactionId||"","extraData.extInfo.paychannel":I.payTypeOutEnum||"","extraData.extInfo.paytime":n(+I.payTime,"yyyy-MM-dd HH:mm:ss")||"","extraData.extInfo.amount":I.totalFee||""})})):c.setData({orderId:I.transactionId||"","extraData.shopId":I.poid||"","extraData.orderId":I.transactionId||"","extraData.extInfo.paychannel":I.payTypeOutEnum||"","extraData.extInfo.paytime":n(+I.payTime,"yyyy-MM-dd HH:mm:ss")||"","extraData.extInfo.amount":I.totalFee||""}),c.getReviewInfo({orderId:p.tradeId||I.transactionId,referType:58});else{var y=c.data.turnUrl;"pay"===u?(d("finance_result_dpshow",{openId:m.openId}),y=(0,t.getMarketAdvertisePath)("stepMtDianping")+"?poi_id=".concat(m.poiId,"&q_oid=").concat(m.userOrderId,"&payOrderId=").concat(m.payOrderId,"&tplType=XC&rate=0&fromWxapp=1&utmSource=wxapp_ugc_payment")):"distribute"===u&&(y=(0,t.getMarketAdvertisePath)("stepMtDianping")+"?poi_id=".concat(I.poid,"&q_oid=").concat(m.userOrderId,"&payOrderId=").concat(m.payOrderId,"&tplType=XC&rate=0&fromWxapp=1&utmSource=wxapp_ugc_pay")),c.setData({turnUrl:encodeURIComponent(y)}),c.getCommentResult({orderId:m.userOrderId,referType:58,platform:1,poiId:m.poiId||I.poid})}}})).catch((function(){c.setData({isLimited:!0})})):c.setData({isLimited:!0})}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/pages/result/tools/rate.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/pages/result/tools/reportParam.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1}),n=require("../../../utils/report.js"),t=n.OS_MAP,r=n.PAGESOURCE_MAP,i=require("../../../utils/report.js").setMetricNew;function p(){var o=getCurrentPages().pop(),n={};try{var i=o.data,p=i.openId,u=i.cityId,a=i.poiId,d=i.payOrderId,c=o.options.pageSource;n={account_id:p,city_id:u,mt_poi_id:a,oct_pay_order_id:d,page_source:void 0===r[c]?-1:r[c],account_type:1,pay_type:"csb"};var s=e.getSystemInfoSync();-1!==s.system.indexOf("iOS")?n.os=t.ios:-1!==s.system.indexOf("Android")?n.os=t.android:n.os=t.unknown}catch(o){}return n}module.exports={bizCouponParam:function(o,e,n){var t=o.directAssign,r=void 0===t?0:t,i=o.bizCouponPackInfo,p=void 0===i?{}:i,u=o.bizCouponInfoList,a=void 0===u?[]:u,d=p.couponNum,c=void 0===d?0:d,s=p.totalDiscountAmount,m=[];return a.length>0&&(m=a.map((function(o){return o&&o.userCouponId}))),{pType:99,rType:r,couponNum:c||a.length,cityId:e,money:s,coupon_id:m.join(","),pageSource:n}},platformCouponParam:function(o,e,n,t,r){var i=o.directAssign,p=void 0===i?0:i,u=o.platformType,a=o.platformCouponPackInfo,d=void 0===a?{}:a,c=o.platformCouponInfoList,s=void 0===c?[]:c,m=d.couponNum,f=d.maxDiscountAmount,y=[];s.length>0&&(y=s.map((function(o){return o&&o.userCouponId})));var l={pType:u,rType:p,couponNum:m||s.length,cityId:e,money:f,coupon_id:y.join(","),pageSource:r};return"number"==typeof n&&(l.zoneSize=n>1?"small":"large"),"number"==typeof t&&(l.showIdx="2-"+(t+1)),o.from&&o.couponId&&(l.from=o.from,l.coupon_id=o.couponId),l},getCommonReportData:p,reportNew:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},t=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,r=p();i(e,o(o({},r),n),t)}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/pages/result/tools/reportParam.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/utils/checkParams.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("../../@babel/runtime/helpers/typeof"),e=require("../npm/@mtfe/zcm-user-fe-utils/index.js"),a=e.checkParams,t=e.checkUrlParams,s=require("./report.js").report;module.exports={checkAndReport:function(e){var c=e.target,i=e.paramRules,o=e.keyPrefix,n=e.reportType;try{var u={};if("object"===r(c))u=a({params:c,paramRules:i});else{if("string"!=typeof c)return;u=t({url:c,paramRules:i})}if(!u.success)return;var p=u.data,m=p.isOK,f=p.errorKeys,l=void 0===f?[]:f,d=p.warningKeys,y=void 0===d?[]:d;if(m)return;var g=l.concat(y),v="".concat(o,"_").concat(g[0]);switch(n){case"error":getApp().owl.error.addError(v,{name:v,msg:JSON.stringify(c)},!0);break;case"metric":s(o,{msg:c,field:g[0]})}}catch(r){}}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/utils/checkParams.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/utils/errorCode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../@babel/runtime/helpers/defineProperty");module.exports=(t(t(t(t(t(t(t(t(t(t(e={UNKNOWN_UUID:{code:99,title:"空二维码",detail:"该二维码未绑定商家"},NO_ORDER:{code:201,title:"订单号异常",detail:"该二维码不支持当前支付渠道",errortitle:"渠道关闭"},PAY_FAILED:{code:202,title:"支付失败"},NOT_FOUND:{code:404,title:"页面不存在"},POI_PAY_WAY_FAILED:{code:2991,title:"该二维码不支持当前支付渠道"},POI_INFO_ERROR:{code:2992,title:"rpc get poiInfo error"},POI_LOSE_ERROR:{code:2993,title:"unknown poi"},RISK_CONTROL_ERROR:{code:2994,title:"超过付款上限，请使用其他支付方式"},FREQUENCY_CONTROL_ERROR:{code:2995,title:"下单频率过高，请稍后重试"},PAY_UNCAUGHT_ERROR:{code:10004,type:"未知错误",title:"服务器开小差，请稍后重试"},GET_TIMEOUT:{code:10005,type:"请求超时",title:"服务器开小差，请稍后重试"},POST_TIMEOUT:{code:10006,type:"请求超时",title:"服务器开小差，请稍后重试"},PARAM_ERROR:{code:10011,type:"参数错误",title:"参数错误，请返回重新下单"},TIMEOUT:{code:12,type:"空二维码",title:"网络不给力呀！请重新扫码支付"},PAY_WAY_FAILED:{code:9999,type:"关闭支付渠道",title:"当前支付渠道不可用"},API_RISK:{code:1999,type:"risk",title:"操作频次过高，请稍后重试"}},"POI_PAY_WAY_FAILED",{code:2991,title:"提示",detail:"该二维码不支持当前支付渠道",errormsg:"渠道关闭"}),"WX_NO_PARAM",{code:2e4,title:"错误二维码",detail:"该二维码未携带商家二维码信息",errortitle:"微信未传递商家二维码参数"}),"WX_NO_UUID",{code:20001,title:"错误二维码",detail:"该二维码非商家二维码",errormsg:"传递二维码无UUID信息"}),"WX_SCAN_ERROR",{code:20003,title:"支付超时",detail:"支付超时，请重新扫码。",errormsg:"微信二维码串码"}),"WX_REQUEST_NO_DATA",{code:20004,title:"请求超时",detail:"请求超时。",errormsg:"微信request无data"}),"WX_REQUEST_NO_INFO",{code:20005,title:"支付超时",detail:"支付超时，请重新扫码。",errormsg:"微信request无info"}),"PAY_UNCAUGHT_ERROR",{code:10004,title:"未知错误",detail:"服务器开小差，请稍后重试"}),"RETURN_NO_CONTENT",{code:10002,title:"未知错误",detail:"服务器开小差，请稍后重试"}),"RETURN_NO_CODE",{code:10004,title:"未知错误",detail:"服务器开小差，请稍后重试"}),"WX_PARAM_NO_ID",{code:20006,title:"微信传递参数错误",detail:"服务器开小差，请稍后重试",errormsg:"服务器开小差，请稍后重试"}),t(t(e,"GET_NO_OPENID",{code:20007,title:"获取微信用户信息失败",detail:"服务器开小差，请稍后重试",errormsg:"服务器开小差，请稍后重试"}),"getErrorByCode",(function(e){if(!e.code)return this.RETURN_NO_CODE;for(var t in this)if(this[t].code===e.code)return this[t];return e})));
},{isPage:false,isComponent:false,currentFile:'finance-ext/utils/errorCode.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/utils/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1}),e=require("../common/appId.js").MT_LIFE_APPID,t=require("../getHost.js"),o=t.getServerHost,r=t.getQrApiHost,i=require("./request.js").request;function c(){return new Promise((function(e,t){n.login({success:function(n){n.code?e(n.code):t()},fail:function(n){t(n)}})}))}function u(e){return new Promise((function(t){n.request({url:"".concat(o("getOpenId"),"?js_code=").concat(e),success:function(n){var e=n.data,o=e.openid||"",r=e.unionid||"",i=e.sessionKey||"";t({openId:o,unionId:r,sessionKey:i})}})}))}function s(){return new Promise((function(n){c().then((function(e){u(e).then((function(e){n(e)}))}))}))}module.exports={WXLogin:s,getAuthCode:c,saveUnionId:function(t,o){n.request({url:r("saveUnionId"),data:{openId:t,appId:e,unionId:o},header:{Accept:"application/json"},method:"POST"})},getMTOpenId:u,WXGetUserInfo:function(e){return new Promise((function(t,r){s().then((function(c){c.openId;var u=c.sessionKey;(function(e,t,r){return new Promise((function(r,c){n.getUserInfo({withCredentials:e,success:function(n){var c=n.iv,u=n.encryptedData;e?function(n,e,t){return new Promise((function(r){i({method:"POST",url:o("encryptedData"),data:{iv:n,encryptedData:e,sessionKey:t}}).then((function(n){n&&n.data&&r(n.data)}))}))}(c,u,t).then((function(n){r(n)})):r(n)},fail:function(n){c(n)}})}))})(e,u).then((function(n){n&&t(n)}),(function(){r()}))}))}))},getStorageSync:function(e){try{return n.getStorageSync(e)}catch(n){owlReport("finance_error_report",{errorType:"getStorageSync error",errorMsg:JSON.stringfy(n)})}}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/utils/login.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/utils/orderReview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1}),t=require("../getHost.js"),a=(t.getServerHost,t.getQrApiHost),r=require("./request.js").request;module.exports={getOrderInfo:function(e){return new Promise((function(t,o){r({data:{providerTradeNo:e.transaction_id},url:a("queryOrder"),method:"POST"}).then((function(e){0===e.code?t(e.data):o({code:e.code})})).catch((function(e){o({err:e})}))}))},checkReviewIsLimited:function(t,r){return new Promise((function(o,n){e.request({url:a("checkPoiLimit"),data:{poiId:t,totalFee:r},method:"POST",success:function(e){var t=e.data||{};0===t.code&&t.data?o(t.data):n({code:t.code})},fail:function(e){n({err:e})}})}))},getReviewInfo:function(t){var a=this;e.request({url:"https://qrcomment.meituan.com/qrcodecomment/getReviewByReferInfo",data:t,method:"POST",success:function(e){var t=e&&e.data||{},r=t.code;if(200===r){var o=t.data||{},n=a.data.comment,i=void 0===n?"":n,c=o.star/10||0;if(i){var d=i.star;d.forEach((function(e,t){e.select=t<c})),a.setData({rated:!0,"comment.star":d,"comment.rate":c})}else a.setData({rated:!0})}else 404===r?a.setData({rated:!1}):console.warn("获取评论状态失败")},fail:function(e){console.warn(e)}})},poiConvert:function(t){return new Promise((function(r,o){e.request({url:a("poiConvert"),data:{poiId:t,appId:30003},method:"POST",success:function(e){e&&e.data&&0===e.data.code?r(e.data.data):o(e)},fail:function(e){o({err:e})}})}))}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/utils/orderReview.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/utils/owl.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),t=require("../../utils/cat.js").request;require("./util.js").serialize;function r(e){getApp().getSysInfo&&getApp().getSysInfo((function(r){var o=[{category:e.category||"resourceError",content:e.content||"自定义错误",level:e.level||"error",network:e.network||"wifi",os:r.os||"iOS",pageUrl:e.pageUrl||"finance/pages/pay/index",project:"mt-weapp",sec_category:e.sec_category||"自定义错误",timestamp:parseInt(+new Date/1e3),unionId:e.unionId||""}];t({url:"https://catfront.dianping.com/api/log?v=1",data:"c="+encodeURIComponent(JSON.stringify(o)),method:"POST",isRequest:!0,header:{"content-type":"application/x-www-form-urlencoded;"}})}))}module.exports={owlReport:function(t,r,o){try{if(!t)return;e.getSysInfo&&e.getSysInfo((function(e){var n=Object.assign({platform:e.platform||"",system:e.system||"",SDKVersion:e.SDKVersion||"",version:e.version||""},o||{}),s=getApp().owl.newMetric();s.setTags(n),s.setMetric(t,r||1),s.report()}))}catch(e){}},owlPayReport:function(t,r,o){try{if(!t)return;e.getSysInfo&&e.getSysInfo((function(e){var n=Object.assign({platform:e.platform||"",system:e.system||"",SDKVersion:e.SDKVersion||"",version:e.version||""},o||{}),s=getApp().owl.newMetric();s.setTags(n),s.setMetric(t,r||1),s.report()}))}catch(e){}},errorWatch:r,owlErrorReport:function(e,t,o,n){try{if(!e)return;var s=getApp().owl.newMetric();if(s.setTags(t||{}),s.setMetric(e,o||1),s.report(),n)r({content:"".concat(JSON.stringify(t||{})),sec_category:e})}catch(e){console.warn(e)}},owlSpeedReport:function(e,t,r){var o=getApp().owl.pageSpeed;o.addPoint&&o.addPoint({position:t,duration:r},e)}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/utils/owl.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/utils/promise.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../@babel/runtime/helpers/typeof"),n=function(){},o="undefined"!=typeof global&&void 0!==global.process&&"function"==typeof global.process.emit,r="undefined"==typeof setImmediate?setTimeout:setImmediate,i=[];function c(){for(var e=0;e<i.length;e++)i[e][0](i[e][1]);i=[],t=!1}function a(e,n){i.push([e,n]),t||(t=!0,r(c,0))}function u(t){var e=t.owner,n=e._state,o=e._data,r=t[n],i=t.then;if("function"==typeof r){n="fulfilled";try{o=r(o)}catch(t){h(i,t)}}f(i,o)||("fulfilled"===n&&s(i,o),"rejected"===n&&h(i,o))}function f(t,n){var o;try{if(t===n)throw new TypeError("A promises callback cannot return that same promise.");if(n&&("function"==typeof n||"object"===e(n))){var r=n.then;if("function"==typeof r)return r.call(n,(function(e){o||(o=!0,n===e?l(t,e):s(t,e))}),(function(e){o||(o=!0,h(t,e))})),!0}}catch(e){return o||h(t,e),!0}return!1}function s(t,e){t!==e&&f(t,e)||l(t,e)}function l(t,e){"pending"===t._state&&(t._state="settled",t._data=e,a(p,t))}function h(t,e){"pending"===t._state&&(t._state="settled",t._data=e,a(y,t))}function d(t){t._then=t._then.forEach(u)}function p(t){t._state="fulfilled",d(t)}function y(t){t._state="rejected",d(t),!t._handled&&o&&global.process.emit("unhandledRejection",t._data,t)}function _(t){global.process.emit("rejectionHandled",t)}function m(t){if("function"!=typeof t)throw new TypeError("Promise resolver "+t+" is not a function");if(this instanceof m==!1)throw new TypeError("Failed to construct 'Promise': Please use the 'new' operator, this object constructor cannot be called as a function.");this._then=[],function(t,e){function n(t){h(e,t)}try{t((function(t){s(e,t)}),n)}catch(t){n(t)}}(t,this)}m.prototype={constructor:m,_state:"pending",_then:null,_data:void 0,_handled:!1,then:function(t,e){var r={owner:this,then:new this.constructor(n),fulfilled:t,rejected:e};return!e&&!t||this._handled||(this._handled=!0,"rejected"===this._state&&o&&a(_,this)),"fulfilled"===this._state||"rejected"===this._state?a(u,r):this._then.push(r),r.then},catch:function(t){return this.then(null,t)}},m.all=function(t){if(!Array.isArray(t))throw new TypeError("You must pass an array to Promise.all().");return new m((function(e,n){var o=[],r=0;function i(t){return r++,function(n){o[t]=n,--r||e(o)}}for(var c,a=0;a<t.length;a++)(c=t[a])&&"function"==typeof c.then?c.then(i(a),n):o[a]=c;r||e(o)}))},m.race=function(t){if(!Array.isArray(t))throw new TypeError("You must pass an array to Promise.race().");return new m((function(e,n){for(var o,r=0;r<t.length;r++)(o=t[r])&&"function"==typeof o.then?o.then(e,n):e(o)}))},m.resolve=function(t){return t&&"object"===e(t)&&t.constructor===m?t:new m((function(e){e(t)}))},m.reject=function(t){return new m((function(e,n){n(t)}))},module.exports=m;
},{isPage:false,isComponent:false,currentFile:'finance-ext/utils/promise.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/utils/report.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/typeof"),t=getApp().globalData.isFirst,o=void 0===t||t,i=require("./owl.js"),n=i.owlReport,a=i.owlPayReport,p=i.owlErrorReport,d=i.owlSpeedReport;function l(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=r.cid,i=void 0===o?"":o,n=r.mid,a=void 0===n?"":n,p=r.bid,d=void 0===p?"":p,l=getCurrentPages().pop(),c=l.route;return e(e({env:getApp().globalData.finance_env,source:1,page_type:2,url:c,client_timestamp:Date.now(),page_id:i,module_id:a,event_id:d},t),{},{biz_param:JSON.stringify(t)})}module.exports={report:function(e,r){try{if(!e)return;var t=r||{};if(this&&this.data){var i=this.data,a=i.openId,d=i.unionId,l=i.poi,c=i.orderId,s=getApp().globalData.finance_env||"",u=getApp().globalData.uuid_type||"";t.poiid=l&&l.poiId?l.poiId:"",t.openid=a||"",t.unionid=d||"",t.isfirst=o?1:0,t.env=s||"",t.uuid_type=u||"",t.orderId=c||""}n(e,1,t)}catch(e){console.warn(e),p("finance_error_report",{errorType:"report_error"})}},payReport:function(e,r){try{if(!e)return;a(e,1,r||{})}catch(e){console.warn(e),p("finance_error_report",{errorType:"report_error"})}},reportPageSpeed:function(e,r,t){d(e,r,t)},setMetricNew:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},o=arguments.length>2&&void 0!==arguments[2]?arguments[2]:1,i=getApp().owl;if(!i)throw new Error("can not get owl");var n={};if("string"==typeof e)n={cid:e,mid:e,bid:e};else{if(!e||"object"!==r(e))throw new Error("incorrect report params");n=e}var a=n.bid||n.cid;t=l(n,t);var p=i.newMetric();p.setTags(t||{}),p.setMetric(a,o||1),p.report()},OS_MAP:{android:1,Android:1,ios:2,iOS:2,unknown:-1},PAGESOURCE_MAP:{pay:0,distribute:2}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/utils/report.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/utils/request.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1}),t=require("./errorCode.js"),r=require("./promise.js"),s=require("./util.js");module.exports={request:function(a){return new r((function(r,i){a||i();var o=Object.assign({},a,{success:function(e){var i=function(e,r){var a={};try{if(r)if(r.data){var i=r.data;if(0===i.code||200===i.code||200===i.status)return a={code:0,data:i.data,msg:"success"};(a=t.getErrorByCode(i)).msg=a.msg||"系统升级中，请稍后重试(".concat(a.code||0,")")}else a=t.WX_REQUEST_NO_DATA;else a=t.WX_REQUEST_NO_INFO}catch(e){a=t.PAY_UNCAUGHT_ERROR}return"PAGE"===e.tip?(s.error(a),!1):"MODAL"===e.tip?(s.showModal({title:"提示",content:"",showCancel:!1}),!1):a}(a,e);i&&e&&r&&r(i)},fail:i});"POST"===a.method?e.request(Object.assign(o,{method:"POST",header:{"content-type":"application/json"}})):e.request(o)}))}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/utils/request.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("finance-ext/utils/util.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1});function n(e,n){if(n=n||null){var r=Object.keys(n).map((function(e){return e+"="+n[e]}));e+="?"+(r=r.join("&"))}return e}module.exports={showModal:function(n){e.showModal(Object.assign({},n,{confirmColor:"#FE8C00"}))},redirectTo:function(n){e.redirectTo({url:n})},formatUrl:n,convertAmount:function(e){for(var n=((e=Number(e)||0)+"").split("");n.length<3;)n.unshift("0");return n.splice(n.length-2,0,"."),Number(n.join(""))},error:function(r){var t=n("/finance-ext/pages/error/index",r);e.redirectTo({url:t})},serialize:function(e){var n=[];for(var r in e)e.hasOwnProperty(r)&&n.push(encodeURIComponent(r)+"="+encodeURIComponent(e[r]));return n.join("&")},formateDate:function(e,n){var r=new Date(e),t={"y+":r.getFullYear(),"M+":r.getMonth()+1,"d+":r.getDate(),"H+":r.getHours(),"m+":r.getMinutes(),"s+":r.getSeconds()};for(var o in t)n=n.replace(new RegExp("(".concat(o,")")),1==="".concat(t[o]).length?"0".concat(t[o]):"".concat(t[o]));return n},compareVersion:function(e,n){e=e.split("."),n=n.split(".");for(var r=Math.max(e.length,n.length);e.length<r;)e.push("0");for(;n.length<r;)n.push("0");for(var t=0;t<r;t++){var o=parseInt(e[t]),i=parseInt(n[t]);if(o>i)return 1;if(o<i)return-1}return 0}};
},{isPage:false,isComponent:false,currentFile:'finance-ext/utils/util.js'});$gwx9_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_0 || [];
function gz$gwx9_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'adBannerList']],[3,'length']],[1,0]])
Z([3,'banner-container'])
Z([a,[3,'height: '],[[7],[3,'height']],[3,'rpx;']])
Z([1,true])
Z([3,'onImgClick'])
Z([3,'onChange'])
Z([3,'onSwiperCreated'])
Z([1,500])
Z([[7],[3,'currentIndex']])
Z([1,2500])
Z([[7],[3,'adBannerList']])
Z(z[3])
Z([1,false])
Z([[2,'>'],[[6],[[7],[3,'adBannerList']],[3,'length']],[1,1]])
Z(z[3])
Z([[7],[3,'thirdpartyReportUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_0=true;
var x=['./finance-ext/components/ad-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_0_1()
var hG=_v()
_(r,hG)
if(_oz(z,0,e,s,gg)){hG.wxVkey=1
var oH=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oJ=_mz(z,'banner-swiper',['auto',3,'bind:clickImg',1,'bind:indexChange',2,'bind:swiperCreated',3,'duration',4,'index',5,'interval',6,'list',7,'loop',8,'showDots',9],[],e,s,gg)
_(oH,oJ)
var cI=_v()
_(oH,cI)
if(_oz(z,13,e,s,gg)){cI.wxVkey=1
}
var lK=_mz(z,'image',['hidden',14,'src',1],[],e,s,gg)
_(oH,lK)
cI.wxXCkey=1
_(hG,oH)
}
hG.wxXCkey=1
hG.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/components/ad-banner/index.wxml'] = [$gwx9_XC_0, './finance-ext/components/ad-banner/index.wxml'];else __wxAppCode__['finance-ext/components/ad-banner/index.wxml'] = $gwx9_XC_0( './finance-ext/components/ad-banner/index.wxml' );
	;__wxRoute = "finance-ext/components/ad-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/components/ad-banner/index.js";define("finance-ext/components/ad-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),r=require("../utils/report.js"),e=require("../utils/mixin.js"),a=require("../utils/utils.js");Component({behaviors:[e.reportBizParamMixins,e.commonMixins],properties:{config:{type:Object,value:{value:[],extraInfo:{},uploadInfo:{}},observer:function(t){this.initConfig(t)}},reportConfig:{type:Object,value:{},observer:function(t){this.initReportConfig(t)}},commonReportData:{type:Object,value:{}},extraParams:{type:Object,value:{openId:"",appId:""}},height:{type:Number,value:380}},data:{currentIndex:0,adBannerList:[],thirdpartyReportUrl:""},attached:function(){this.exposedBannerAd=[]},methods:{initConfig:function(r){var e=r||{},a=e.value,i=void 0===a?[]:a,n=(e.extraInfo,[]);i&&i.length&&i.forEach((function(r){var e=r.turnUrl,a=r.imageUrl;n.push(t(t({},r),{imgUrl:e,img:a}))})),this.setData({adBannerList:n})},initReportConfig:function(t){var r={};if(t&&"{}"!==JSON.stringify(t))r=t;else if(this.data.config&&this.data.config.uploadInfo){var e=this.data.config.uploadInfo.cat||[];r={viewKey:e[0]&&e[0].key,clickKey:e[1]&&e[1].key}}this.reportKeys=r},onChange:function(t){var e=t.detail,a=this.data.adBannerList;this.setData({currentIndex:e});var i=a[e]||{},n=this.bannerAdParams(i),o=i.adId;o&&-1===this.exposedBannerAd.indexOf(o)&&((0,r.onReport)(this.reportKeys.viewKey,n),!0===i.isUploadToExternal&&this.reportThirdPartyBanner(i),this.exposedBannerAd.push(o))},onImgClick:function(t){var e=t.detail,i=this.bannerAdParams(e);(0,r.onReport)(this.reportKeys.clickKey,i);var n=e||{},o=n.turnType,s=n.turnUrl,d=n.turnAppId,p=this.handleLinkUrl(s);setTimeout((function(){(0,a.jumpUrl)({turnType:o,turnUrl:p,turnAppId:d})}),200)},onSwiperCreated:function(){var t=this.data.adBannerList;if(t&&t.length){var r=t[0]||{};this.reportFirstBanner(r),!0===r.isUploadToExternal&&this.reportThirdPartyBanner(r);var e=r.adId;e&&this.exposedBannerAd.push(e)}},reportFirstBanner:function(t){var e=this.bannerAdParams(t);(0,r.onReport)(this.reportKeys.viewKey,e)},reportThirdPartyBanner:function(t){var e=t.adId,a=t.pvUploadUrl,i=void 0===a?"":a;if(e&&-1===this.exposedBannerAd.indexOf(e)&&i){var n=this.bannerAdParams(t)||{},o=n.catOpts;(void 0===o?{}:o).pvUploadUrl=i,(0,r.onReport)(this.reportKeys.thirdPartyKey,n),this.setData({thirdpartyReportUrl:i})}},bannerAdParams:function(){var r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=r.adId,a=void 0===e?"":e,i=this.data.config.env,n=this.getReportBizParam(a);return t(t(t({},this.data.commonReportData),{},{biz_param:JSON.stringify(n)},r),{},{env:i})}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/components/ad-banner/index.js'});require("finance-ext/components/ad-banner/index.js");$gwx9_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_1 || [];
function gz$gwx9_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_1=true;
var x=['./finance-ext/components/dialog/dialog.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_1_1()
var tM=_v()
_(r,tM)
if(_oz(z,0,e,s,gg)){tM.wxVkey=1
var eN=_n('slot')
_(tM,eN)
}
tM.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/components/dialog/dialog.wxml'] = [$gwx9_XC_1, './finance-ext/components/dialog/dialog.wxml'];else __wxAppCode__['finance-ext/components/dialog/dialog.wxml'] = $gwx9_XC_1( './finance-ext/components/dialog/dialog.wxml' );
	;__wxRoute = "finance-ext/components/dialog/dialog";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/components/dialog/dialog.js";define("finance-ext/components/dialog/dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{title:{type:String,value:"收藏成功"},content:{type:String,value:"点击授权将收藏同步到美团App"},confirmText:{type:String,value:"授权"},cancelText:{type:String,value:"关闭"},showDialog:{type:Boolean,observer:function(t){this.setData({isShow:t})}}},data:{isShow:!1},methods:{_hideDialog:function(){this.setData({isShow:!this.data.isShow})},_showDialog:function(){this.setData({isShow:!this.data.isShow})},cancelEvent:function(){this.triggerEvent("cancelEvent")},confirmEvent:function(){this.triggerEvent("confirmEvent")}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/components/dialog/dialog.js'});require("finance-ext/components/dialog/dialog.js");$gwx9_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_2 || [];
function gz$gwx9_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canUseNavigatorTarget']])
Z([3,'gotoMiniProgram'])
Z([3,'class-a class-b class-c'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_2=true;
var x=['./finance-ext/components/mini-program/mini-program.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_2_1()
var oP=_v()
_(r,oP)
if(_oz(z,0,e,s,gg)){oP.wxVkey=1
var xQ=_n('slot')
_(oP,xQ)
}
else{oP.wxVkey=2
var oR=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var fS=_n('slot')
_(oR,fS)
_(oP,oR)
}
oP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/components/mini-program/mini-program.wxml'] = [$gwx9_XC_2, './finance-ext/components/mini-program/mini-program.wxml'];else __wxAppCode__['finance-ext/components/mini-program/mini-program.wxml'] = $gwx9_XC_2( './finance-ext/components/mini-program/mini-program.wxml' );
	;__wxRoute = "finance-ext/components/mini-program/mini-program";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/components/mini-program/mini-program.js";define("finance-ext/components/mini-program/mini-program.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1});Component({externalClasses:["class-a","class-b","class-c"],properties:{appId:String,path:String,extraData:Object,version:String},data:{canUseNavigatorTarget:a.canIUse&&a.canIUse("navigator.target")},methods:{gotoMiniProgram:function(){if(a.navigateToMiniProgram){var t=this.data,e=t.appId,i=t.path,n=t.extraData,r=t.version;a.navigateToMiniProgram({appId:e,path:i,extraData:n,envVersion:r?"release":r,success:function(){console.log("打开小程序成功:",e)},fail:function(){}})}}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/components/mini-program/mini-program.js'});require("finance-ext/components/mini-program/mini-program.js");$gwx9_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_3 || [];
function gz$gwx9_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'open']])
Z([3,'onAnimationEnd'])
Z([a,[[2,'?:'],[[7],[3,'isOfficial']],[1,'modal-mask-official'],[1,'modal-mask']],[3,' anim-'],[[7],[3,'animMode']]])
Z([[7],[3,'isOfficial']])
Z([3,'close'])
Z([3,'modal-container'])
Z([3,'cancelBubbleOfficial'])
Z([3,'modal-wrapper-official'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_3=true;
var x=['./finance-ext/components/modal/modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_3_1()
var hU=_v()
_(r,hU)
if(_oz(z,0,e,s,gg)){hU.wxVkey=1
var oV=_mz(z,'view',['bind:animationend',1,'class',1],[],e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,3,e,s,gg)){cW.wxVkey=1
var oX=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var lY=_mz(z,'view',['catchtap',6,'class',1],[],e,s,gg)
var aZ=_n('slot')
_(lY,aZ)
_(oX,lY)
_(cW,oX)
}
else{cW.wxVkey=2
var t1=_n('slot')
_(cW,t1)
}
cW.wxXCkey=1
_(hU,oV)
}
hU.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/components/modal/modal.wxml'] = [$gwx9_XC_3, './finance-ext/components/modal/modal.wxml'];else __wxAppCode__['finance-ext/components/modal/modal.wxml'] = $gwx9_XC_3( './finance-ext/components/modal/modal.wxml' );
	;__wxRoute = "finance-ext/components/modal/modal";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/components/modal/modal.js";define("finance-ext/components/modal/modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{show:{type:Boolean,value:!1,observer:function(e){e?this.setData({animMode:"in",open:!0}):this.setData({animMode:"out"})}},isOfficial:Boolean},data:{animMode:"in",open:!1,isOfficial:!1},methods:{close:function(e){if("modal-wrapper-official"===e.currentTarget.id)return!1;this.triggerEvent("close",null,{bubbles:!0,composed:!0})},cancelBubbleOfficial:function(){},onAnimationEnd:function(){"out"===this.data.animMode&&this.setData({open:!1})}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/components/modal/modal.js'});require("finance-ext/components/modal/modal.js");$gwx9_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_4 || [];
function gz$gwx9_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasConfig']])
Z([a,[3,'popup_container popup-effect '],[[2,'?:'],[[7],[3,'isShow']],[1,'popup-show'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isHide']],[1,'popup-hide'],[1,'']]])
Z([[7],[3,'isShow']])
Z([3,'tapPopUpImg'])
Z([3,'popup_content_bg'])
Z([a,[3,'background-image:url(\x27'],[[7],[3,'popUpImgUrl']],[3,'\x27); '],[[7],[3,'popImgWidth']],z[1][3],[[7],[3,'popImgHeight']]])
Z([3,'popImageError'])
Z([3,'popImageLoad'])
Z([1,true])
Z(z[5][2])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_4=true;
var x=['./finance-ext/components/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_4_1()
var b3=_v()
_(r,b3)
if(_oz(z,0,e,s,gg)){b3.wxVkey=1
var o4=_n('view')
_rz(z,o4,'class',1,e,s,gg)
var x5=_v()
_(o4,x5)
if(_oz(z,2,e,s,gg)){x5.wxVkey=1
}
var o6=_mz(z,'view',['bindtap',3,'class',1,'style',2],[],e,s,gg)
var f7=_mz(z,'image',['binderror',6,'bindload',1,'hidden',2,'src',3],[],e,s,gg)
_(o6,f7)
_(o4,o6)
x5.wxXCkey=1
_(b3,o4)
}
b3.wxXCkey=1
b3.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/components/popup/index.wxml'] = [$gwx9_XC_4, './finance-ext/components/popup/index.wxml'];else __wxAppCode__['finance-ext/components/popup/index.wxml'] = $gwx9_XC_4( './finance-ext/components/popup/index.wxml' );
	;__wxRoute = "finance-ext/components/popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/components/popup/index.js";define("finance-ext/components/popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../@babel/runtime/helpers/typeof"),a=require("../utils/report.js"),o=t(require("../utils/addVisitTimes.js")),p=require("../utils/mixin.js"),s=require("../utils/utils.js");Component({behaviors:[p.commonMixins],properties:{config:{type:Object,value:{env:"prod",value:[],extraInfo:{},uploadInfo:{}},observer:function(t){this.initConfig(t)}},extraParams:{type:Object,value:{openId:"",appId:""}},reportConfig:{type:Object,value:{viewKey:"showPopUp",clickKey:"clickPopUp",clickCloseBtnKey:"clickCloseBtn"}},commonReportData:{type:Object,value:{}}},data:{hasConfig:!1,popUpStatus:!1,popUpImgUrl:"",isHide:!1,isShow:!1,isTransition:!1,imgLoaded:!1,popImgWidth:"",popImgHeight:""},methods:{initConfig:function(t){var i=this;this.isFirst=!0;var a=!t||!t.value||void 0===t.value||"object"===e(t.value)&&!Object.keys(t.value).length;if(!a){var p=t||{},s=p.value,r=p.env,n=s||{},u=n.visitTimes,h=n.showTimes,d=n.adId,l=n.name,c=n.popUpImgUrl,m=void 0===c?"":c,v=!(s&&s.noTransition&&!0===s.noTransition);if(this.setData({hasConfig:!a,popUpImgUrl:m,isTransition:v}),u<h){var g=this.data.extraParams||{},f=g.openId,U=void 0===f?"":f,I=g.appId,S=void 0===I?"":I;this.triggerEvent("beforeShowPopUp",{name:l}),setTimeout((function(){i.setData({popUpStatus:!0}),i.firstPopReport(),i.updateShowStatus()}),100),(0,o.default)({openId:U,appId:S,adId:d,env:r})}}},updateShowStatus:function(){var t=this.data,i=t.hasConfig,e=t.popUpImgUrl,a=t.popUpStatus,o=t.imgLoaded,p=a&&i&&e&&o;!!p!=!!this.data.isShow&&this.setData({isShow:!!p})},tapMask:function(){this.setData({popUpStatus:!1}),this.updateShowStatus()},tapCloseBtn:function(){var t=this.data.reportConfig.clickCloseBtnKey;this.popUpReport(t),this.tapMask()},tapPopUpImg:function(){var t=this.data,i=t.reportConfig,e=t.config,a=i.clickKey;this.popUpReport(a);var o=e.value,p=o.turnType,r=o.turnUrl,n=o.turnAppId,u=o.name;1!==p&&(this.setData({popUpStatus:!1,isTransition:!1}),this.updateShowStatus(),(0,s.jumpUrl)({turnType:p,turnUrl:this.handleLinkUrl(r),turnAppId:n}),this.triggerEvent("afterClickPopUp",{turnType:p,turnUrl:r,name:u}))},firstPopReport:function(){var t=this.data,i=t.hasConfig,e=t.reportConfig;if(t.popUpStatus&&i){var a=e.viewKey;this.popUpReport(a)}this.isFirst&&(this.isFirst=!this.isFirst)},popUpReport:function(t){if(t){var e=this.data,o=e.config,p=e.commonReportData,s=o.env,r=o.value,n=r.adId,u=r.name,h=i(i({},this.getReportBizParam()),{},{current_comp_activity_id:n});(0,a.onReport)(t,i(i({env:s,adId:n,name:u,popUpName:u,isFirst:this.isFirst},p),{},{biz_param:JSON.stringify(h)}))}},popImageLoad:function(t){var i=t.detail,e=i.width,a=i.height,o=e&&a;this.setData({popImgWidth:o?"width:".concat(e,"rpx;"):"",popImgHeight:o?"height:".concat(a,"rpx;"):"",imgLoaded:!!o}),this.updateShowStatus()},popImageError:function(t){var i=t.detail.errMsg,e=void 0===i?"":i;e&&console.log(e),this.setData({imgLoaded:!1}),this.updateShowStatus()}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/components/popup/index.js'});require("finance-ext/components/popup/index.js");$gwx9_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_5 || [];
function gz$gwx9_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'list']],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]]])
Z([[7],[3,'auto']])
Z([3,'indexChange'])
Z([[7],[3,'loop']])
Z([3,'swiper-comp'])
Z([[7],[3,'duration']])
Z([[7],[3,'showDots']])
Z([[7],[3,'interval']])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'clickListItem'])
Z([3,'swiper-item'])
Z([[7],[3,'item']])
Z([3,'swiper-img'])
Z([[6],[[7],[3,'item']],[3,'img']])
Z([[2,'&&'],[[7],[3,'list']],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,1]]])
Z(z[10])
Z(z[4])
Z([[6],[[7],[3,'list']],[1,0]])
Z(z[13])
Z([3,'aspectFit'])
Z([[6],[[6],[[7],[3,'list']],[1,0]],[3,'img']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_5=true;
var x=['./finance-ext/components/swiper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_5_1()
var h9=_v()
_(r,h9)
if(_oz(z,0,e,s,gg)){h9.wxVkey=1
var o0=_mz(z,'swiper',['autoplay',1,'bindchange',1,'circular',2,'class',3,'duration',4,'indicatorDots',5,'interval',6],[],e,s,gg)
var cAB=_v()
_(o0,cAB)
var oBB=function(aDB,lCB,tEB,gg){
var bGB=_mz(z,'swiper-item',['bindtap',10,'class',1,'data-item',2],[],aDB,lCB,gg)
var oHB=_mz(z,'image',['class',13,'src',1],[],aDB,lCB,gg)
_(bGB,oHB)
_(tEB,bGB)
return tEB
}
cAB.wxXCkey=4
_2z(z,8,oBB,e,s,gg,cAB,'item','index','index')
_(h9,o0)
}
else if(_oz(z,15,e,s,gg)){h9.wxVkey=2
var xIB=_mz(z,'view',['bindtap',16,'class',1,'data-item',2],[],e,s,gg)
var oJB=_mz(z,'image',['class',19,'mode',1,'src',2],[],e,s,gg)
_(xIB,oJB)
_(h9,xIB)
}
h9.wxXCkey=1
h9.wxXCkey=3
h9.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/components/swiper/index.wxml'] = [$gwx9_XC_5, './finance-ext/components/swiper/index.wxml'];else __wxAppCode__['finance-ext/components/swiper/index.wxml'] = $gwx9_XC_5( './finance-ext/components/swiper/index.wxml' );
	;__wxRoute = "finance-ext/components/swiper/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/components/swiper/index.js";define("finance-ext/components/swiper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{list:{type:Array,default:[]},auto:{type:Boolean,default:!1},loop:{type:Boolean,default:!1},interval:{type:Number,default:3e3},threshold:{type:Number,default:50},duration:{type:Number,default:300},showDots:{type:Boolean,default:!1}},attached:function(){this.triggerEvent("swiperCreated")},methods:{indexChange:function(e){var t=(e.detail||{}).current;this.triggerEvent("indexChange",t)},clickListItem:function(e){var t=e.currentTarget.dataset.item,r=void 0===t?{}:t;this.triggerEvent("clickImg",r)}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/components/swiper/index.js'});require("finance-ext/components/swiper/index.js");$gwx9_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_6 || [];
function gz$gwx9_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_6=true;
var x=['./finance-ext/components/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_6_1()
var cLB=_v()
_(r,cLB)
if(_oz(z,0,e,s,gg)){cLB.wxVkey=1
}
cLB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/components/toast/toast.wxml'] = [$gwx9_XC_6, './finance-ext/components/toast/toast.wxml'];else __wxAppCode__['finance-ext/components/toast/toast.wxml'] = $gwx9_XC_6( './finance-ext/components/toast/toast.wxml' );
	;__wxRoute = "finance-ext/components/toast/toast";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/components/toast/toast.js";define("finance-ext/components/toast/toast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{title:{type:String,observer:function(t){t&&this.openToast(t)}},mask:{type:Boolean,value:!1},show:{type:Boolean,value:!1},duration:{type:Number,value:2e3}},data:{animMode:"in"},methods:{openToast:function(t){var e=this,i=this.data;"string"==typeof t?i.title=t:Object.assign(i,t),i.show=!0,i.animMode="in",this.setData(i),clearTimeout(this.toastTimeId),this.toastTimeId=setTimeout((function(){e.setData({animMode:"out"})}),i.duration)},onAnimationEnd:function(){"out"===this.data.animMode&&(this.setData({show:!1,title:""}),this.triggerEvent("close"))}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/components/toast/toast.js'});require("finance-ext/components/toast/toast.js");$gwx9_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_7 || [];
function gz$gwx9_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'openMiniProgram']])
Z([[6],[[7],[3,'miniProgramParams']],[3,'appId']])
Z([3,'report'])
Z([3,'class-a'])
Z([[6],[[7],[3,'miniProgramParams']],[3,'extraData']])
Z([[6],[[7],[3,'miniProgramParams']],[3,'path']])
Z([3,'miniProgram'])
Z([3,'openApp'])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_7=true;
var x=['./finance-ext/pages/result/components/action-zone/action-zone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_7_1()
var oNB=_v()
_(r,oNB)
if(_oz(z,0,e,s,gg)){oNB.wxVkey=1
var cOB=_mz(z,'mini-program',['appId',1,'catchtap',1,'classA',2,'extraData',3,'path',4,'target',5],[],e,s,gg)
var oPB=_n('slot')
_(cOB,oPB)
_(oNB,cOB)
}
else{oNB.wxVkey=2
var lQB=_mz(z,'view',['catchtap',7,'class',1],[],e,s,gg)
var aRB=_n('slot')
_(lQB,aRB)
_(oNB,lQB)
}
oNB.wxXCkey=1
oNB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/components/action-zone/action-zone.wxml'] = [$gwx9_XC_7, './finance-ext/pages/result/components/action-zone/action-zone.wxml'];else __wxAppCode__['finance-ext/pages/result/components/action-zone/action-zone.wxml'] = $gwx9_XC_7( './finance-ext/pages/result/components/action-zone/action-zone.wxml' );
	;__wxRoute = "finance-ext/pages/result/components/action-zone/action-zone";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/pages/result/components/action-zone/action-zone.js";define("finance-ext/pages/result/components/action-zone/action-zone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({externalClasses:["class-a"],properties:{openMiniProgram:Boolean,miniProgramParams:Object,couponPackInfo:Object,from:String,couponId:String},methods:{takeActionReport:function(){var o=this.data,t=o.from,a=o.couponId,e=this.data.couponPackInfo||{},p=e.platformType,n=e.assignType;this.triggerEvent("takeactionreport",{platformType:p,assignType:n,from:t,couponId:a},{bubbles:!0,composed:!0})},openApp:function(){var o=(this.data.couponPackInfo||{}).platformType,t=(this.data.miniProgramParams||{}).path;this.triggerEvent("openapppage",{platformType:o,path:t},{bubbles:!0,composed:!0}),this.takeActionReport()}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/pages/result/components/action-zone/action-zone.js'});require("finance-ext/pages/result/components/action-zone/action-zone.js");$gwx9_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_8 || [];
function gz$gwx9_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([[7],[3,'show']])
Z([3,'coupon-list-scroll'])
Z([[6],[[7],[3,'info']],[3,'platformCouponInfoList']])
Z([3,'uid'])
Z([[2,'!=='],[[6],[[7],[3,'info']],[3,'platformType']],[[7],[3,'poi']]])
Z([3,'coupon-action'])
Z([[6],[[7],[3,'item']],[3,'userCouponId']])
Z([[7],[3,'couponPackInfo']])
Z([3,'modal'])
Z([[7],[3,'miniProgarmData']])
Z([[7],[3,'openMiniProgram']])
Z([[6],[[7],[3,'couponDesc']],[3,'length']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_8=true;
var x=['./finance-ext/pages/result/components/coupon-modal/coupon-modal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_8_1()
var eTB=_mz(z,'modal',['isOfficial',0,'show',1],[],e,s,gg)
var bUB=_mz(z,'scroll-view',['scrollY',-1,'class',2],[],e,s,gg)
var oVB=_n('view')
var oXB=_v()
_(oVB,oXB)
var fYB=function(h1B,cZB,o2B,gg){
var o4B=_v()
_(o2B,o4B)
if(_oz(z,5,h1B,cZB,gg)){o4B.wxVkey=1
var l5B=_mz(z,'action-zone',['class',6,'couponId',1,'couponPackInfo',2,'from',3,'miniProgramParams',4,'openMiniProgram',5],[],h1B,cZB,gg)
_(o4B,l5B)
}
o4B.wxXCkey=1
o4B.wxXCkey=3
return o2B
}
oXB.wxXCkey=4
_2z(z,3,fYB,e,s,gg,oXB,'item','index','uid')
var xWB=_v()
_(oVB,xWB)
if(_oz(z,12,e,s,gg)){xWB.wxVkey=1
}
xWB.wxXCkey=1
_(bUB,oVB)
_(eTB,bUB)
_(r,eTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/components/coupon-modal/coupon-modal.wxml'] = [$gwx9_XC_8, './finance-ext/pages/result/components/coupon-modal/coupon-modal.wxml'];else __wxAppCode__['finance-ext/pages/result/components/coupon-modal/coupon-modal.wxml'] = $gwx9_XC_8( './finance-ext/pages/result/components/coupon-modal/coupon-modal.wxml' );
	;__wxRoute = "finance-ext/pages/result/components/coupon-modal/coupon-modal";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/pages/result/components/coupon-modal/coupon-modal.js";define("finance-ext/pages/result/components/coupon-modal/coupon-modal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../config.js"),p=require("../../../../common/appId.js").MT_LIFE_APPID;Component({properties:{show:Boolean,info:{type:Object,observer:function(o){o&&this.setData({couponNum:o.couponNum||0,bgDesc:o.ext?o.ext.bgDesc:"",couponDesc:o.ext?o.ext.couponDesc:[],openMiniProgram:!!o.miniJumpInfo&&o.miniJumpInfo.appId!==p,miniProgarmData:{appId:o.miniJumpInfo&&o.miniJumpInfo.appId,path:o.miniJumpInfo&&o.miniJumpInfo.jumpUrl,extraData:{fromMTApp:1,from:"zcm.qrpay"}},couponPackInfo:{platformType:o.platformType,assignType:o.assignType}})}}},data:{couponNum:0,bgDesc:"优惠券已放入美团APP-我的卡券",couponDesc:[],poi:o.PLATFORM_MAP.SJ,openMiniProgram:!1,miniProgarmData:{},couponPackInfo:{}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/pages/result/components/coupon-modal/coupon-modal.js'});require("finance-ext/pages/result/components/coupon-modal/coupon-modal.js");$gwx9_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_9 || [];
function gz$gwx9_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'platformActivityInfoList']],[[2,'>'],[[6],[[7],[3,'platformActivityInfoList']],[3,'length']],[1,0]]])
Z([3,'coupon-group-scroll'])
Z([[7],[3,'leftTo']])
Z([[7],[3,'platformActivityInfoList']])
Z([3,'uid'])
Z([3,'getLoginCode'])
Z([3,'wxMobileLoginDirect'])
Z([3,'openAppPage'])
Z([3,'takeActionReport'])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'directAssign']],[1,'openCouponGroup'],[1,'tapAssignCoupons']])
Z([a,[3,'coupon-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'code']],[1,404]],[1,'coupon-empty'],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'platformType']])
Z([[7],[3,'item']])
Z([[7],[3,'size']])
Z([[7],[3,'userId']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_9=true;
var x=['./finance-ext/pages/result/components/platform-coupon-section/platform-coupon-section.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_9_1()
var t7B=_v()
_(r,t7B)
if(_oz(z,0,e,s,gg)){t7B.wxVkey=1
var e8B=_mz(z,'scroll-view',['scrollWithAnimation',-1,'scrollX',-1,'class',1,'scrollLeft',1],[],e,s,gg)
var b9B=_v()
_(e8B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_mz(z,'platform-coupon',['bind:getLoginCodeEvent',5,'bind:getPhoneNumEvent',1,'bind:openapppage',2,'bind:takeactionreport',3,'bind:tap',4,'class',5,'data-index',6,'data-platform',7,'item',8,'size',9,'userId',10],[],oBC,xAC,gg)
_(fCC,hEC)
return fCC
}
b9B.wxXCkey=4
_2z(z,3,o0B,e,s,gg,b9B,'item','index','uid')
_(t7B,e8B)
}
t7B.wxXCkey=1
t7B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/components/platform-coupon-section/platform-coupon-section.wxml'] = [$gwx9_XC_9, './finance-ext/pages/result/components/platform-coupon-section/platform-coupon-section.wxml'];else __wxAppCode__['finance-ext/pages/result/components/platform-coupon-section/platform-coupon-section.wxml'] = $gwx9_XC_9( './finance-ext/pages/result/components/platform-coupon-section/platform-coupon-section.wxml' );
	;__wxRoute = "finance-ext/pages/result/components/platform-coupon-section/platform-coupon-section";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/pages/result/components/platform-coupon-section/platform-coupon-section.js";define("finance-ext/pages/result/components/platform-coupon-section/platform-coupon-section.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/defineProperty"),o=require("../../tools/reportParam.js"),a=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1}),e=require("../../tools/platformCoupon.js"),n=e.getMtCoupons,i=e.assignMtCoupons,r=e.getPlatformActivityConfig,p=require("../../config.js").PLATFORM_MAP,s=require("../../data/oceanConfig.js").RESULT,f=0;Component({properties:{payInfo:{type:Object},userId:{type:String},poi:{type:Object},cityId:{type:String}},data:{platformActivityInfoList:[],size:0,leftTo:0},methods:{getMtCoupons:n,getPlatformActivityConfig:r,assignMtCoupons:i,fetchMtcoupons:function(t){var o=this;this.platformActivityConfig={},this.getMtCoupons(t).then((function(t){if(t&&t.data){var a=t.data.platformActivityInfoList||[],e=a.map((function(t){return t.platformType}))||[];r({platformTypeList:e}).then((function(t){t&&t.data&&(o.platformActivityConfig=t.data),o.formatMtCoupon(a)})).catch((function(t){o.formatMtCoupon(a),console.log(t)}))}}))},formatMtCoupon:function(t){var a=this;t.length>0&&(0,o.reportNew)("finance_mtczone_show"),t.forEach((function(e,n){var i=a.platformActivityConfig[e.platformType]||{},r=i.bgDesc,p=i.couponDesc;e.ext={bgDesc:r,couponDesc:p},a.parseCouponItem(e),(0,o.reportNew)(s.mtCouponPV,(0,o.platformCouponParam)(e,a.data.cityId,t.length,n))})),this.setData({platformActivityInfoList:t,size:t.length},(function(){t.length>2&&a.changeScrollLeft()}))},parseCouponItem:function(t){return 1===t.directAssign&&t.platformCouponInfoList&&t.platformCouponInfoList&&t.platformCouponInfoList.forEach((function(t){t.minConsumption=t.minConsumption/100,t.discountAmount=t.discountAmount/100,t.uid=f++})),t.maxDiscountAmount=t.platformCouponPackInfo&&t.platformCouponPackInfo.maxDiscountAmount/100,t.uid=f++,t},changeScrollLeft:function(){var t=this;setTimeout((function(){t.setData({leftTo:1e4},(function(){setTimeout((function(){t.setData({leftTo:0})}),500)}))}),500)},openCouponGroup:function(t){var a="number"==typeof t?t:t.target.dataset.index,e=this.data.cityId,n=this.data.platformActivityInfoList||[],i=n[a]||{};1===i.directAssign&&i.platformCouponInfoList&&i.platformCouponInfoList.length>0&&(i.couponNum=i.platformCouponInfoList.length,this.triggerEvent("showCouponModel",{couponInfo:i,showCouponGroup:!0}),(0,o.reportNew)("finance_mtcmodal_show",(0,o.platformCouponParam)(i,e,n.length,a)))},tapAssignCoupons:function(t){var a=this.data,e=a.payInfo,n=a.userId,i=a.poi,r=a.cityId,p=t.currentTarget.dataset.platform||t.target.dataset.platform,s=t.currentTarget.dataset.index||t.target.dataset.index,f=t.currentTarget.dataset.type||t.target.dataset.type,c=this.data.platformActivityInfoList||[],u=c[s]||{};if(n&&0===u.directAssign&&p){this.manualGetPlatformCoupon({platformType:p,userId:n,payInfo:e,poi:i,index:s,type:f});var m=Object.assign({auth:0},(0,o.platformCouponParam)(u,r,c.length,s));(0,o.reportNew)("finance_mtcassign",m)}},manualGetPlatformCoupon:function(a){var e=this,n=a.platformType,i=a.userId,r=a.payInfo,p=a.poi,s=a.index,f=a.type,c=this,u=this.data.cityId;this.assignMtCoupons({platformType:n,userId:i,payInfo:r,poi:p}).then((function(a){if(a&&a.data){var i=a.data.platformAssignCouponInfo||{};i.directAssign=1,i.assignType=0,i.platformType=n;var r=e.platformActivityConfig[n]||{},p=r.bgDesc,m=r.couponDesc;i.ext={bgDesc:p,couponDesc:m};var l=(i=c.parseCouponItem(i)).platformCouponInfoList||[];0===l.length&&(f||(i.code=404,c.triggerEvent("openToast",{msg:"已抢光"}))),c.setData(t({},"platformActivityInfoList[".concat(s,"]"),i));var d=c.data.platformActivityInfoList||[];(0,o.reportNew)("finance_mtcassign_succ",(0,o.platformCouponParam)(i,u,d.length,s)),(l.length>1||l.length>0&&f)&&c.openCouponGroup(s)}else c.setData(t({},"platformActivityInfoList[".concat(s,"].code"),404)),c.triggerEvent("openToast",{msg:"已抢光"}),(0,o.reportNew)("finance_mtcassign_fail",{pType:n,cityId:u})}))},openAppPage:function(t){var o=t.detail||{},e=o.platformType,n=o.path;if(e===p.DC)this.triggerEvent("openToast",{msg:"前往美团app使用"});else{var i=n||"";i&&a.navigateTo({url:i})}},takeActionReport:function(t){var a=t.detail||{},e=a.platformType,n=a.assignType,i=a.from,r=a.couponId,p=this.data.cityId;(0,o.reportNew)("finance_mtcmodal_use",(0,o.platformCouponParam)({platformType:e,directAssign:n,from:i,couponId:r},p))},wxMobileLoginDirect:function(t){var e,n,i,r=this,p=this.data.platformActivityInfoList||[],s=this.data.cityId;t.detail.detail?(e=t.detail.target.dataset.platform,n=t.detail.target.dataset.index,i=t.detail.target.dataset.type,t.detail.detail):(e=t.target.dataset.platform,n=t.target.dataset.index,i=t.target.dataset.type,t.detail),(0,o.reportNew)("finance_mtcauth_confirm",{pType:e});var f=getApp().accountSDK;f.getAuthInfo().then((function(t){if(console.log("info: ",t),t){var o=t.userId;r.triggerEvent("setUserId",{userId:o,hadUserId:!0});var p=r.data,s=p.payInfo,c=p.poi;r.manualGetPlatformCoupon({platformType:e,userId:o,payInfo:s,poi:c,index:n,type:i});try{a.setStorage({key:"finance_userId",data:o})}catch(t){}}else f.login()}));var c=this.data.platformActivityInfoList[n]||{},u=Object.assign({auth:1},(0,o.platformCouponParam)(c,s,p.length,n));(0,o.reportNew)("finance_mtcassign",u)}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/pages/result/components/platform-coupon-section/platform-coupon-section.js'});require("finance-ext/pages/result/components/platform-coupon-section/platform-coupon-section.js");$gwx9_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_10 || [];
function gz$gwx9_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[9],[[9],[[9],[[10],[[7],[3,'data']]],[[10],[[7],[3,'item']]]],[[8],'size',[[7],[3,'size']]]],[[8],'userId',[[7],[3,'userId']]]])
Z([[2,'?:'],[[2,'>'],[[7],[3,'size']],[1,1]],[1,'more'],[1,'one']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_10=true;
var x=['./finance-ext/pages/result/components/platform-coupon/platform-coupon.wxml','one-template.wxml','more-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_10_1()
var cGC=e_[x[0]].i
_ai(cGC,x[1],e_,x[0],1,1)
_ai(cGC,x[2],e_,x[0],1,35)
var oHC=_v()
_(r,oHC)
var lIC=_oz(z,1,e,s,gg)
var aJC=_gd(x[0],lIC,e_,d_)
if(aJC){
var tKC=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oHC.wxXCkey=3
aJC(tKC,tKC,oHC,gg)
gg.f=cur_globalf
}
else _w(lIC,x[0],1,82)
cGC.pop()
cGC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/components/platform-coupon/platform-coupon.wxml'] = [$gwx9_XC_10, './finance-ext/pages/result/components/platform-coupon/platform-coupon.wxml'];else __wxAppCode__['finance-ext/pages/result/components/platform-coupon/platform-coupon.wxml'] = $gwx9_XC_10( './finance-ext/pages/result/components/platform-coupon/platform-coupon.wxml' );
	;__wxRoute = "finance-ext/pages/result/components/platform-coupon/platform-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/pages/result/components/platform-coupon/platform-coupon.js";define("finance-ext/pages/result/components/platform-coupon/platform-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../../common/appId.js").MT_LIFE_APPID;Component({properties:{size:Number,userId:String,item:{type:Object,observer:function(o){o&&this.parse(o)}}},data:{data:{totalAmount:0,totalAmountText:"",platformType:"",platformTypeText:"",platformActionText:"",couponSize:0,logo:"",couponNumDescription:"",code:"",miniProgarmData:{},couponPackInfo:{},couponId:"",ext:{},isTurnToOuter:!1}},methods:{parse:function(t){var e=t.directAssign,n=t.assignType,p=t.platformType,a=t.platformCouponInfoList,i=void 0===a?[]:a,r=t.platformCouponPackInfo,u=void 0===r?{}:r,m=t.maxDiscountAmount,c=t.code,s=(t.ext,t.miniJumpInfo),f={platformType:p,platformTypeText:u.couponPackName||"",platformActionText:u.clickButtonName||"",totalAmount:m,totalAmountText:u.discountDiscription,couponNumDescription:u.couponNumDescription,couponSize:1===e&&i?i.length:0,code:c,isTurnToOuter:!!s&&s.appId!==o,miniProgarmData:{appId:s&&s.appId,path:s&&s.jumpUrl,extraData:{fromMTApp:1,from:"zcm.qrpay"}},couponPackInfo:{platformType:p,assignType:n},couponId:1===i.length?i[0].userCouponId:""};this.setData({data:f})},getMobileLoginInfo:function(o){var t=o.detail||{};this.triggerEvent("getPhoneNumEvent",t)}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/pages/result/components/platform-coupon/platform-coupon.js'});require("finance-ext/pages/result/components/platform-coupon/platform-coupon.js");$gwx9_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_11 || [];
function gz$gwx9_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'uf '],[[2,'?:'],[[7],[3,'unionId']],[1,'coupon'],[1,'coupon__nounionid']],[3,' '],[[2,'?:'],[[2,'&&'],[[7],[3,'unionId']],[[2,'==='],[[7],[3,'couponSize']],[1,0]]],[1,'coupon__empty'],[1,'']]])
Z([3,'coupon__desc uf uf-column uf-center'])
Z([[2,'>'],[[7],[3,'couponSize']],[1,1]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'received']],[1,0]],[[2,'==='],[[7],[3,'couponSize']],[1,1]]])
Z([[2,'!'],[[7],[3,'unionId']]])
Z([[2,'&&'],[[7],[3,'unionId']],[[2,'>'],[[7],[3,'couponSize']],[1,1]]])
Z([[2,'&&'],[[7],[3,'unionId']],[[2,'==='],[[7],[3,'couponSize']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_11=true;
var x=['./finance-ext/pages/result/components/poi-coupon/poi-coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_11_1()
var bMC=_n('view')
_rz(z,bMC,'class',0,e,s,gg)
var fQC=_n('view')
_rz(z,fQC,'class',1,e,s,gg)
var cRC=_v()
_(fQC,cRC)
if(_oz(z,2,e,s,gg)){cRC.wxVkey=1
}
var hSC=_v()
_(fQC,hSC)
if(_oz(z,3,e,s,gg)){hSC.wxVkey=1
}
cRC.wxXCkey=1
hSC.wxXCkey=1
_(bMC,fQC)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,4,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(bMC,xOC)
if(_oz(z,5,e,s,gg)){xOC.wxVkey=1
}
var oPC=_v()
_(bMC,oPC)
if(_oz(z,6,e,s,gg)){oPC.wxVkey=1
}
oNC.wxXCkey=1
xOC.wxXCkey=1
oPC.wxXCkey=1
_(r,bMC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/components/poi-coupon/poi-coupon.wxml'] = [$gwx9_XC_11, './finance-ext/pages/result/components/poi-coupon/poi-coupon.wxml'];else __wxAppCode__['finance-ext/pages/result/components/poi-coupon/poi-coupon.wxml'] = $gwx9_XC_11( './finance-ext/pages/result/components/poi-coupon/poi-coupon.wxml' );
	;__wxRoute = "finance-ext/pages/result/components/poi-coupon/poi-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/pages/result/components/poi-coupon/poi-coupon.js";define("finance-ext/pages/result/components/poi-coupon/poi-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{unionId:{type:String},item:{type:Object,observer:function(t){t||(t={}),this.setData({totalAmount:t.totalDiscountAmount||"",bizName:t.couponPackName||"",couponNumDescription:t.couponNumDescription||"",totalAmountText:t.discountDiscription||"",btnText:t.clickButtonName||""})}},itemFirst:{type:Object,observer:function(t){t||(t=[]),this.setData({itemFirst:t,couponSize:t.length})}},received:{type:Number,observer:function(t){this.setData({received:t})}}},data:{totalAmount:0,totalAmountText:"礼券包",bizName:"",couponSize:0,itemFirst:[],btnText:"",couponNumDescription:""},methods:{getUserInfoForGetPoiCoupon:function(t){this.triggerEvent("getUserUnionIdForPoiCoupon",t)},showPoiCouponDirect:function(){this.triggerEvent("showCouponList",!0)}}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/pages/result/components/poi-coupon/poi-coupon.js'});require("finance-ext/pages/result/components/poi-coupon/poi-coupon.js");$gwx9_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_12 || [];
function gz$gwx9_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,''])
Z([3,'btn-reset-in-result'])
Z([3,'default'])
Z([3,'onStepToShareOrRebate'])
Z([3,'share-rebate'])
Z([[7],[3,'activityType']])
Z([[7],[3,'pictureUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_12=true;
var x=['./finance-ext/pages/result/components/share-coupon/share-coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_12_1()
var cUC=_mz(z,'button',['bindgetuserinfo',0,'class',1,'openType',1],[],e,s,gg)
var oVC=_mz(z,'image',['bindtap',3,'class',1,'data-couponType',2,'src',3],[],e,s,gg)
_(cUC,oVC)
_(r,cUC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/components/share-coupon/share-coupon.wxml'] = [$gwx9_XC_12, './finance-ext/pages/result/components/share-coupon/share-coupon.wxml'];else __wxAppCode__['finance-ext/pages/result/components/share-coupon/share-coupon.wxml'] = $gwx9_XC_12( './finance-ext/pages/result/components/share-coupon/share-coupon.wxml' );
	;__wxRoute = "finance-ext/pages/result/components/share-coupon/share-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/pages/result/components/share-coupon/share-coupon.js";define("finance-ext/pages/result/components/share-coupon/share-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{unionId:{type:String},item:{type:Object,observer:function(t){console.log(t),this.setData({activityType:t.activityType||0,activityId:t.activityId||"",pictureUrl:t.pictureUrl||this.data.pictureUrl})}}},data:{start:"",activityType:"",activityId:"",pictureUrl:"https://s3plus.meituan.net/v1/mss_e2821d7f0cfe4ac1bf9202ecf9590e67/cdn-prod/file:44411a40/img_redpack.png"},methods:{onStepToShareOrRebate:function(){this.triggerEvent("stepToShareOrRebate",this.data.activityType)}},ready:function(){var t=this;this.timer=setTimeout((function(){t.setData({start:!0})}),2e3)}});
},{isPage:false,isComponent:true,currentFile:'finance-ext/pages/result/components/share-coupon/share-coupon.js'});require("finance-ext/pages/result/components/share-coupon/share-coupon.js");$gwx9_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_13 || [];
function gz$gwx9_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([[2,'==='],[[7],[3,'payStat']],[1,'PAY_SUCCESS']])
Z([3,'coupon-full-page'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'openId',[[7],[3,'openId']]],[[8],'isLimited',[[7],[3,'isLimited']]]],[[8],'rated',[[7],[3,'rated']]]],[[8],'poi',[[7],[3,'poi']]]],[[8],'payInfo',[[7],[3,'payInfo']]]],[[8],'getDiscountItems',[[7],[3,'getDiscountItems']]]],[[8],'getMemberBalance',[[7],[3,'getMemberBalance']]]],[[8],'showMoreDiscountDetails',[[7],[3,'showMoreDiscountDetails']]]],[[8],'extraData',[[7],[3,'extraData']]]],[[8],'DP_REVIEW_APPID',[[7],[3,'DP_REVIEW_APPID']]]],[[8],'utmSource',[[7],[3,'utmSource']]]],[[8],'userId',[[7],[3,'userId']]]],[[8],'isShowDpBtn',[[7],[3,'isShowDpBtn']]]],[[8],'turnUrlType',[[7],[3,'turnUrlType']]]],[[8],'turnUrl',[[7],[3,'turnUrl']]]],[[8],'subscribeTitle',[[7],[3,'subscribeTitle']]]],[[8],'payInfoMoneyCountMember',[[7],[3,'payInfoMoneyCountMember']]]],[[8],'isShowActualFee',[[7],[3,'isShowActualFee']]]],[[8],'actualFee',[[7],[3,'actualFee']]]],[[8],'ratePoiEnv',[[7],[3,'ratePoiEnv']]]])
Z([3,'result'])
Z([[9],[[8],'sharePoiCoupons',[[7],[3,'sharePoiCoupons']]],[[8],'unionId',[[7],[3,'unionId']]]])
Z([3,'shareCoupon'])
Z([[7],[3,'commonReportData']])
Z([[7],[3,'bannerConfig']])
Z([[7],[3,'hamletsExtraParams']])
Z([3,'383'])
Z([[7],[3,'bannerReportConfig']])
Z(z[7])
Z([[7],[3,'sBannerConfig']])
Z(z[9])
Z([3,'180'])
Z([[7],[3,'sBannerReportConfig']])
Z([3,'openToast'])
Z([3,'setUserId'])
Z([3,'showCouponModel'])
Z([[7],[3,'cityId']])
Z([3,'platform-coupon-section'])
Z([[7],[3,'payInfo']])
Z([[7],[3,'poi']])
Z([[7],[3,'userId']])
Z(z[7])
Z([[7],[3,'popUpConfig']])
Z(z[9])
Z([[7],[3,'popUpReportConfig']])
Z([3,'closeCouponGroup'])
Z([3,'openAppPage'])
Z([3,'takeActionReport'])
Z([[7],[3,'couponInfo']])
Z([[7],[3,'showCouponGroup']])
Z([[7],[3,'errMsg']])
Z([[2,'==='],[[7],[3,'payStat']],[1,'PAY_FAIL']])
Z([[8],'payFail',[[7],[3,'payFail']]])
Z([3,'payFail'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_13=true;
var x=['./finance-ext/pages/result/index.wxml','template/payFail.wxml','template/result.wxml','template/mtShareCoupons.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_13_1()
var aXC=e_[x[0]].i
_ai(aXC,x[1],e_,x[0],1,2)
_ai(aXC,x[2],e_,x[0],1,40)
_ai(aXC,x[3],e_,x[0],1,77)
var tYC=_n('view')
_rz(z,tYC,'class',0,e,s,gg)
var eZC=_v()
_(tYC,eZC)
if(_oz(z,1,e,s,gg)){eZC.wxVkey=1
var b1C=_n('view')
_rz(z,b1C,'class',2,e,s,gg)
var o2C=_v()
_(b1C,o2C)
var x3C=_oz(z,4,e,s,gg)
var o4C=_gd(x[0],x3C,e_,d_)
if(o4C){
var f5C=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
o2C.wxXCkey=3
o4C(f5C,f5C,o2C,gg)
gg.f=cur_globalf
}
else _w(x3C,x[0],1,235)
var c6C=_v()
_(b1C,c6C)
var h7C=_oz(z,6,e,s,gg)
var o8C=_gd(x[0],h7C,e_,d_)
if(o8C){
var c9C=_1z(z,5,e,s,gg) || {}
var cur_globalf=gg.f
c6C.wxXCkey=3
o8C(c9C,c9C,c6C,gg)
gg.f=cur_globalf
}
else _w(h7C,x[0],1,535)
var o0C=_mz(z,'banner',['commonReportData',7,'config',1,'extraParams',2,'height',3,'reportConfig',4],[],e,s,gg)
_(b1C,o0C)
var lAD=_mz(z,'banner',['commonReportData',12,'config',1,'extraParams',2,'height',3,'reportConfig',4],[],e,s,gg)
_(b1C,lAD)
var aBD=_mz(z,'platform-coupon-section',['bind:openToast',17,'bind:setUserId',1,'bind:showCouponModel',2,'cityId',3,'id',4,'payInfo',5,'poi',6,'userId',7],[],e,s,gg)
_(b1C,aBD)
var tCD=_mz(z,'popUp',['commonReportData',25,'config',1,'extraParams',2,'reportConfig',3],[],e,s,gg)
_(b1C,tCD)
_(eZC,b1C)
var eDD=_mz(z,'coupon-modal',['bind:close',29,'bind:openapppage',1,'bind:takeactionreport',2,'info',3,'show',4],[],e,s,gg)
_(eZC,eDD)
var bED=_n('toast')
_rz(z,bED,'title',34,e,s,gg)
_(eZC,bED)
}
else if(_oz(z,35,e,s,gg)){eZC.wxVkey=2
var oFD=_v()
_(eZC,oFD)
var xGD=_oz(z,37,e,s,gg)
var oHD=_gd(x[0],xGD,e_,d_)
if(oHD){
var fID=_1z(z,36,e,s,gg) || {}
var cur_globalf=gg.f
oFD.wxXCkey=3
oHD(fID,fID,oFD,gg)
gg.f=cur_globalf
}
else _w(xGD,x[0],1,1668)
}
eZC.wxXCkey=1
eZC.wxXCkey=3
_(r,tYC)
aXC.pop()
aXC.pop()
aXC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2],x[3]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/result/index.wxml'] = [$gwx9_XC_13, './finance-ext/pages/result/index.wxml'];else __wxAppCode__['finance-ext/pages/result/index.wxml'] = $gwx9_XC_13( './finance-ext/pages/result/index.wxml' );
	;__wxRoute = "finance-ext/pages/result/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/pages/result/index.js";define("finance-ext/pages/result/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,o,t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/typeof"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../@babel/runtime/helpers/objectSpread2"),p=require("../../../npm/@dp/owl-wxapp/es6/index.js"),s=t(require("../../../utils/lx.js")),u=require("./tools/reportParam.js"),c=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-ext",{privacyMode:!1}),d=p.owl.pageSpeed,l=p.owl.pvManager,I=require("./tools/login.js"),f=I.getUnionId,g=(I.bindGetUserinfo,require("../../utils/request.js").request),m=require("../../getHost.js").getQrApiHost,y=require("./data/oceanConfig.js").RESULT,h=require("./tools/pay.js"),_=h.pollingOrder,S=h.showFailStat,v=h.queryPayStatus,C=h.getCommentResult,w=require("./tools/poi.js").getPoiInfo,D=require("../../common/appId.js"),P=D.MT_LIFE_APPID,b=D.MT_WM_APPID,T=D.DP_REVIEW_APPID,R=require("../../utils/orderReview.js"),O=R.getOrderInfo,q=R.checkReviewIsLimited,x=R.getReviewInfo,A=require("./tools/rate.js").initRate,U=(require("../../utils/util.js"),require("./data/types.js").ACTIVITY_TYPE),k=require("./config.js"),M=k.PLATFORM_MAP,j=k.PLATFORM_COPYWRITING,N=require("../../utils/checkParams.js").checkAndReport;(0,p.page)({name:"finance_result",data:{uuid:"",userOrderId:"",openId:"",unionId:"",transactionId:"",actualFee:"",payStat:"QUERY",payFail:{result:"",msg:""},payInfoMoneyCountMember:0,poi:{},ratePoiEnv:"mt",payInfo:{},getDiscountItems:[],getMemberBalance:[],isFirstGetUI:!0,poiActivities:[],poiData:{},mtCoupons:[],hadUserId:!1,userId:"",showCouponsModal:!1,currentCoupon:{},couponType:"",utmSource:"wxapp_ugc_payment",isLimited:!1,rated:!1,orderId:"",paychannel:1,canIUse:c.canIUse("button.open-type.getUserInfo"),showMoreDiscountDetails:!1,indicatorDots:!1,autoplay:!0,interval:5e3,currentIndex:0,duration:1e3,DP_REVIEW_APPID:T,MT_WM_APPID:b,pageSource:"",extraData:{customToken:{},referType:58,referId:0,orderId:"",shopId:"",env:"mt",source:"",extInfo:{customStar:0,paytime:"",amount:"",paychannel:1}},wmExtraData:{fromMTApp:1,from:"zcm.qrpay"},poiActivityCoupons:{},sharePoiCoupons:{},pointCounpons:{},showCouponGroup:!1,couponInfo:null,errMsg:"",cityId:"",env:getApp().globalData.finance_env,xcxConfig:{WXAd:!1},turnUrl:"",turnUrlType:!0,isShowDpBtn:!1,isShowActualFee:!1,bannerConfig:{},bannerReportConfig:{viewKey:y.bannerPV,clickKey:y.bannerClick},sBannerConfig:{},sBannerReportConfig:{viewKey:y.sBannerPV,clickKey:y.sBannerClick},popUpConfig:{},popUpReportConfig:{viewKey:y.popUpPV,clickKey:y.popUpClick},couponConfig:{},poiCouponConfig:{},commonReportData:{},hamletsExtraParams:{}},pollingOrder:_,getCommentResult:C,showFailStat:S,queryPayStatus:v,getPoiInfo:w,getUnionId:f,getOrderInfo:O,initRate:A,checkReviewIsLimited:q,getReviewInfo:x,toRebate:function(){var e=getApp().globalData.finance_env,o=this.data,t=o.activityId,r=o.pageSource,a=o.payInfo.payOrderId,n=o.poi.poiId;(0,u.reportNew)("finance_result_tap_rebate",{env:e,poiid:n,orderid:a,activityid:t,pageSource:r}),c.navigateTo({url:"/finance-coupon/pages/share-rebate/share-rebate?activityId=".concat(t,"&orderId=").concat(a,"&poiId=").concat(n,"&depth=1&env=").concat(e)})},clickRate:function(){var e=this.data||{},o=e.rated,t=e.turnUrlType,r=e.turnUrl,a=e.openId,n=e.orderId,i=e.utmSource,p=e.pageSource,s=this.data.poi.poiId;o||(N(t?{target:{poiId:s,utmSource:i},paramRules:{errorRule:{poiId:"number",utmSource:"string"}},keyPrefix:"finance_result_dp_rate_params",reportType:"metric"}:{target:decodeURIComponent(r),paramRules:{errorRule:{poi_id:"string",q_oid:"string",payOrderId:"string"}},keyPrefix:"finance_result_mt_rate_params",reportType:"metric"}),(0,u.reportNew)("finance_result_todpreview",{openId:a,orderId:n,platType:t?2:1,pageSource:p}))},toShareCoupon:function(){var e=getApp().globalData.finance_env,o=this.data,t=o.activityId,r=o.pageSource,a=o.payInfo,n=a.money,i=a.payOrderId,p=o.poi.poiId;(0,u.reportNew)("finance_result_tap_shareCoupon",{env:e,poiid:p,orderid:i,activityid:t,pageSource:r}),c.navigateTo({url:"/finance-coupon/pages/share-couponpack-couponpack/share-couponpack-couponpack?c=".concat(t,"&o=").concat(i,"&orderMoney=").concat(n,"&p=").concat(p,"&env=").concat(e)})},onShow:function(){this.onShowTime||l.report();var e=this.data||{},o=e.orderId,t=e.payOrderId,r=e.userOrderId,a=e.openId,n=e.turnUrlType,i=e.pageSource,p=this.data.poi.poiId;(0,u.reportNew)("finance_qrpay_result_pv",{order_id:t,poi_id:p,openid:a,pageSource:i}),this.onShowTime=Date.now(),n?o&&this.getReviewInfo({orderId:o,referType:58}):this.getCommentResult({orderId:r,referType:58,platform:1,poiId:p})},onLoad:function(e){var o;e.payTimeStamp&&d.addPoint({position:1,duration:Date.now()-parseInt(e.payTimeStamp,10)}),d._appStart&&d.addPoint({position:2,duration:Date.now()-d._appStart}),this._options=e,this.setData({hamletsExtraParams:i(i({},e),{},{appId:P})}),getApp().globalData.finance_env=e.env||"prod",N({target:e,paramRules:{errorRule:"payOrder"===e.pageSource?{transaction_id:"string",out_trade_no:"string"}:{userOrderId:"string",uuid:"string",openId:"string",payOrderId:"string",poiId:"string"}},keyPrefix:"finance_result_enter_params",reportType:"error"}),setTimeout((function(){"pay"===e.pageSource&&s.default.set("scene",1072),s.default.pageView(y.pv.cid,{pageSource:e.pageSource}),(0,u.reportNew)(y.pv,{pageSource:e.pageSource})}),0);try{(o=e.mtUserId?e.mtUserId:c.getStorageSync("finance_userId"))&&this.setData({userId:o,hadUserId:!0})}catch(e){}e.mtUserId=o,this.initPage(e)},onHide:function(){var e=Math.floor((Date.now()-this.onShowTime)/1e3);(0,u.reportNew)("finance_result_stay_pv",{duration:e,pageSource:this.data.pageSource}),d.addPoint({positon:5,duration:1e3*e})},initPage:(o=n(a().mark((function e(o){var t=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.setData({userOrderId:o.userOrderId||"",uuid:o.uuid||"",payOrderId:o.payOrderId||"",unionId:o.unionId||"",openId:o.openId||"","poi.poiId":o.poiId||"",transactionId:o.transaction_id||"",outTradeNo:o.out_trade_no||"",pageSource:o.pageSource}),o&&"payOrder"===o.pageSource?this.getOrderInfo({transaction_id:o.transaction_id}).then((function(e){e&&"{}"!==JSON.stringify(e)&&(t.setData({"poi.poiId":e.poid||"","poi.poiName":e.poidName||"",actualFee:(e.totalFee/100).toFixed(2)||"",payStat:"PAY_SUCCESS"}),t.initRate({payInfo:{},orderInfo:e,options:o,source:"distribute"}),(0,u.reportNew)("finance_result_init",{order_id:e.transactionId,poi_id:e.poid,openid:o.openId,pageSource:o.pageSource}))})).catch((function(e){console.log(e),(0,u.reportNew)("finance_result_initerr",{err:e,pageSource:o.pageSource}),c.reLaunch({url:"/index/pages/mt/mt"})})):this.pollingOrder(o.userOrderId,o.payOrderId).then((function(e){t.getPoiInfo(o.uuid).then((function(r){t.setData({cityId:r.cityId}),t.initHamletsComponents({options:o,poi:r,payInfo:e})}),(function(){})),t.initRate({payInfo:e,orderInfo:{},options:o,source:"pay"})}),(function(){t.showFailStat()}));case 2:case"end":return e.stop()}}),e,this)}))),function(e){return o.apply(this,arguments)}),initHamletsComponents:(e=n(a().mark((function e(o){var t,r,n,i,p,s,c,d,l,I,f,y,h,_,S,v=this;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=o.options,r=void 0===t?{}:t,n=o.poi,i=void 0===n?{}:n,p=o.payInfo,s=i.poiId,c=i.cityId,d=r.openId,l=r.pageSource,I=void 0===l?"pay":l){e.next=5;break}return e.abrupt("return");case 5:return e.prev=5,f="qrcomment_".concat(I,"_xcx"),e.next=9,g({url:m("getComponentsOfPage"),method:"POST",data:{pid:f,dimensions:{cityId:parseInt(c,10),payWay:"WEIXIN",payType:"c2b",customerTypes:[],poiId:s},extraParams:{openId:d,appId:P,poiId:s}}});case 9:(y=e.sent)&&y.data&&(h=(0,u.getCommonReportData)(),_=getCurrentPages().pop(),S=_.route,this.setData({bannerConfig:y.data["".concat(f,"_bossBanner")]||{},sBannerConfig:y.data["".concat(f,"_smallBanner")]||{},popUpConfig:y.data["".concat(f,"_popUp")]||{},couponConfig:y.data["".concat(f,"_couponSection")]||{},poiCouponConfig:y.data["".concat(f,"_poiCoupon")]||{},commonReportData:{env:getApp().globalData.finance_env,source:1,page_type:2,url:S,biz_param:JSON.stringify(h)}},(function(){var e=v.data,o=e.couponConfig;e.poiCouponConfig,o&&o.value&&"{}"!==JSON.stringify(o.value)&&v.selectComponent("#platform-coupon-section").fetchMtcoupons({payInfo:p,poi:i,mtUserId:r.mtUserId,pageSource:r.pageSource})}))),e.next=15;break;case 13:e.prev=13,e.t0=e.catch(5);case 15:case"end":return e.stop()}}),e,this,[[5,13]])}))),function(o){return e.apply(this,arguments)}),getMoreDiscountDetails:function(){var e=this.data,o=e.payInfo,t=void 0===o?{}:o,r=e.openId,a=e.pageSource;(0,u.reportNew)("finance_result_discount_spread",{openId:r,payOrderId:t.payOrderId,pageSource:a}),this.setData({showMoreDiscountDetails:!this.data.showMoreDiscountDetails})},onShowPoiCouponList:function(e){var o=this.data,t=o.poiActivityCoupons,r=o.cityId,a=o.pageSource,n=Object.assign({},t);n.platformType=99,n.ext={},n.ext.couponDesc=j[n.platformType],n.platformCouponPackInfo=Object.assign({},t.bizCouponPackInfo),n.platformCouponInfoList=Object.assign([],t.bizCouponInfoList),n.couponNum=t.bizCouponInfoList&&t.bizCouponInfoList.length||0,n.platformCouponInfoList.length>0&&((0,u.reportNew)("finance_mtpoic_all_show",(0,u.bizCouponParam)(t,r,a)),this.setData({couponInfo:n,showCouponGroup:e.detail}))},onStepToShareOrRebateI:function(e){switch(e.detail){case U.SHARE_REBATE:this.toRebate();break;case U.SHARED_CARD:this.toShareCoupon()}},showCouponModel:function(e){var o=e.detail||{},t=o.couponInfo,r=o.showCouponGroup;this.setData({couponInfo:t,showCouponGroup:r})},closeCouponGroup:function(){this.setData({showCouponGroup:!1})},openAppPage:function(e){var o=e.detail||{},t=o.platformType,r=o.path;if(t===M.DC)this.openToast("前往美团app使用");else{var a=r||"";a&&c.navigateTo({url:a})}},takeActionReport:function(e){var o=e.detail||{},t=o.platformType,r=o.assignType,a=o.from,n=o.couponId,i=this.data,p=i.cityId,s=i.pageSource;(0,u.reportNew)("finance_mtcmodal_use",(0,u.platformCouponParam)({platformType:t,directAssign:r,from:a,couponId:n},p,s))},openToast:function(e){var o="";"string"==typeof e?o=e:"object"===r(e)&&(o=e.detail.msg),this.setData({errMsg:o})},setUserId:function(e){this.setData(e.detail)}});
},{isPage:true,isComponent:true,currentFile:'finance-ext/pages/result/index.js'});require("finance-ext/pages/result/index.js");$gwx9_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_14 || [];
function gz$gwx9_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_14=true;
var x=['./finance-ext/pages/webview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_14_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-ext/pages/webview/index.wxml'] = [$gwx9_XC_14, './finance-ext/pages/webview/index.wxml'];else __wxAppCode__['finance-ext/pages/webview/index.wxml'] = $gwx9_XC_14( './finance-ext/pages/webview/index.wxml' );
	;__wxRoute = "finance-ext/pages/webview/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-ext/pages/webview/index.js";define("finance-ext/pages/webview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)({data:{toUrl:""},onLoad:function(t){this.setData({toUrl:decodeURIComponent(t.target)})}});
},{isPage:true,isComponent:true,currentFile:'finance-ext/pages/webview/index.js'});require("finance-ext/pages/webview/index.js");